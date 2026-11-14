import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

const DB_NAME = process.env.MONGODB_DB || "aura";
const COLLECTION_NAME = "tasks";

const priorities = ["Low", "Medium", "High", "Urgent"];
const statuses = ["Pending", "In Progress", "Completed", "Cancelled"];

// GET: Fetch all tasks
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const tasks = await db
      .collection(COLLECTION_NAME)
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedTasks = tasks.map((task) => ({
      ...task,
      id: task._id.toString(),
      _id: undefined,
    }));

    return NextResponse.json({
      success: true,
      tasks: formattedTasks,
    });
  } catch (error) {
    console.error("GET Tasks Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch tasks." },
      { status: 500 }
    );
  }
}

// POST: Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || !body.title.trim()) {
      return NextResponse.json(
        { success: false, message: "Task title is required." },
        { status: 400 }
      );
    }

    if (!priorities.includes(body.priority || "Medium")) {
      return NextResponse.json(
        { success: false, message: "Invalid task priority." },
        { status: 400 }
      );
    }

    if (!statuses.includes(body.status || "Pending")) {
      return NextResponse.json(
        { success: false, message: "Invalid task status." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const now = new Date().toISOString();

    const newTask = {
      title: body.title.trim(),
      description: body.description || "",
      priority: body.priority || "Medium",
      status: body.status || "Pending",
      assignedTo: body.assignedTo || null,
      dueDate: body.dueDate || null,
      createdAt: now,
      updatedAt: now,
      completedAt:
        body.status === "Completed" ? now : null,
    };

    const result = await db
      .collection(COLLECTION_NAME)
      .insertOne(newTask);

    return NextResponse.json(
      {
        success: true,
        message: "Task created successfully.",
        task: {
          ...newTask,
          id: result.insertedId.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Task Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create task." },
      { status: 500 }
    );
  }
}

// PATCH: Update an existing task
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Valid task ID is required." },
        { status: 400 }
      );
    }

    const allowedFields = [
      "title",
      "description",
      "priority",
      "status",
      "assignedTo",
      "dueDate",
    ];

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (updates[field] !== undefined) {
        updateData[field] = updates[field];
      }
    }

    if (
      updateData.title !== undefined &&
      (typeof updateData.title !== "string" ||
        !updateData.title.trim())
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid task title." },
        { status: 400 }
      );
    }

    if (
      updateData.priority !== undefined &&
      !priorities.includes(updateData.priority as string)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid task priority." },
        { status: 400 }
      );
    }

    if (
      updateData.status !== undefined &&
      !statuses.includes(updateData.status as string)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid task status." },
        { status: 400 }
      );
    }

    if (updateData.title) {
      updateData.title = (updateData.title as string).trim();
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const collection = db.collection(COLLECTION_NAME);

    const existingTask = await collection.findOne({
      _id: new ObjectId(id),
    });

    if (!existingTask) {
      return NextResponse.json(
        { success: false, message: "Task not found." },
        { status: 404 }
      );
    }

    const nextStatus = updateData.status ?? existingTask.status;

    if (nextStatus === "Completed") {
      if (existingTask.status !== "Completed") {
        updateData.completedAt = new Date().toISOString();
      }
    } else {
      updateData.completedAt = null;
    }

    updateData.updatedAt = new Date().toISOString();

    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    const updatedTask = await collection.findOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({
      success: true,
      message: "Task updated successfully.",
      task: {
        ...updatedTask,
        id: updatedTask?._id.toString(),
        _id: undefined,
      },
    });
  } catch (error) {
    console.error("PATCH Task Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update task." },
      { status: 500 }
    );
  }
}

// DELETE: Delete a task
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Valid task ID is required." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const result = await db
      .collection(COLLECTION_NAME)
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Task not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE Task Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete task." },
      { status: 500 }
    );
  }
}