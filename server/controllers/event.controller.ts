//Node.js + Express server
import { Response } from "express";
import { prisma } from "../prisma.js";
import { Prisma } from "@prisma/client";

import { AuthRequest } from "../middleware/auth.middleware.js";

/* ========================================
   CREATE EVENT
======================================== */
export const createEvent = async (req: AuthRequest, res: Response) => {
  try {
    const {
      title,
      description,
      date,
      location,
      collegeId,
      maxSeats,
      registrationDeadline,
    } = req.body;

    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        collegeId: Number(collegeId),
        organizerId: req.user!.userId,
        maxSeats: maxSeats ? Number(maxSeats) : null,
        registrationDeadline: registrationDeadline
          ? new Date(registrationDeadline)
          : null,
      },
    });

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create event" });
  }
};

/* ========================================
   GET EVENTS (with search + pagination)
======================================== */
export const getEvents = async (req: AuthRequest, res: Response) => {
  try {
    const { search = "", page = "1", limit = "10" } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

   const whereCondition: Prisma.EventWhereInput = {
  isDeleted: false,
  ...(search
    ? {
        OR: [
          {
            title: {
              contains: String(search),
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: String(search),
              mode: "insensitive",
            },
          },
        ],
      }
    : {}),
};


    const [events, total] = await prisma.$transaction([
      prisma.event.findMany({
        where: whereCondition,
        include: {
          college: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limitNumber,
      }),
      prisma.event.count({ where: whereCondition }),
    ]);

    res.json({
      data: events,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch events" });
  }
};

/* ========================================
   UPDATE EVENT
======================================== */
export const updateEvent = async (req: AuthRequest, res: Response) => {
  try {
    const eventId = Number(req.params.id);
    const { title, description, date, location, maxSeats } = req.body;

    const event = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event)
      return res.status(404).json({ message: "Event not found" });

    if (event.organizerId !== req.user!.userId)
      return res.status(403).json({ message: "Not authorized" });

    const updated = await prisma.event.update({
      where: { id: eventId },
      data: {
        title,
        description,
        date: new Date(date),
        location,
        maxSeats: maxSeats ? Number(maxSeats) : null,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update event" });
  }
};

/* ========================================
   SOFT DELETE EVENT
======================================== */
export const deleteEvent = async (req: AuthRequest, res: Response) => {
  try {
    const eventId = Number(req.params.id);

    const event = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event)
      return res.status(404).json({ message: "Event not found" });

    if (event.organizerId !== req.user!.userId)
      return res.status(403).json({ message: "Not authorized" });

    await prisma.event.update({
      where: { id: eventId },
      data: { isDeleted: true },
    });

    res.json({ message: "Event deleted (soft delete)" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete event" });
  }
};

/* ========================================
   REGISTER FOR EVENT (Transaction Safe)
======================================== */
export const registerForEvent = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (req.user!.role !== "STUDENT")
      return res.status(403).json({ message: "Only students can register" });

    const eventId = Number(req.params.id);

    const result = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({
        where: { id: eventId },
        include: { registrations: true },
      });

      if (!event || event.isDeleted)
        throw new Error("Event not found");

      if (
        event.registrationDeadline &&
        new Date() > event.registrationDeadline
      )
        throw new Error("Registration closed");

      if (event.maxSeats) {
        const approvedCount = event.registrations.filter(
          (r) => r.status === "APPROVED"
        ).length;

        if (approvedCount >= event.maxSeats)
          throw new Error("Event is full");
      }

      return await tx.registration.create({
        data: {
          userId: req.user!.userId,
          eventId,
        },
      });
    });

    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

/* ========================================
   EVENT ANALYTICS
======================================== */
export const getEventStats = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const eventId = Number(req.params.id);

    const registrations = await prisma.registration.findMany({
      where: { eventId },
    });

    const total = registrations.length;
    const approved = registrations.filter(r => r.status === "APPROVED").length;
    const rejected = registrations.filter(r => r.status === "REJECTED").length;
    const attended = registrations.filter(r => r.attended).length;

    res.json({
      totalRegistrations: total,
      approved,
      rejected,
      attended,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};
