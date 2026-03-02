import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, getToken } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";



export default function OrganizerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = getToken();

  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New event fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  // ===============================
  // Protect Route
  // ===============================
  useEffect(() => {
    if (!user || user.role !== "ORGANIZER") {
      navigate("/auth/organizer?tab=login");
    }
  }, [user, navigate]);

  // ===============================
  // Fetch Events
  // ===============================
  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/events");
      const data = await res.json();
      setEvents(data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch events");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // ===============================
  // Create Event
  // ===============================
  const handleCreate = async () => {
    if (!title || !description || !date || !location) {
      return alert("Fill all fields");
    }

    try {
      const res = await fetch("http://localhost:8081/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          date,
          location,
          collegeId: 1, // temporary
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Failed to create event");
      }

      // Reset form
      setTitle("");
      setDescription("");
      setDate("");
      setLocation("");

      fetchEvents();
    } catch (err) {
      alert("Server error");
    }
  };

  // ===============================
  // Delete Event
  // ===============================
  const handleDelete = async (id: number) => {
    try {
      await fetch(`http://localhost:8081/api/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchEvents();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  if (!user || user.role !== "ORGANIZER") {
    return null;
  }

  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
          <h1 className="text-2xl font-bold">Organizer Dashboard</h1>

          {/* ================= Create Event ================= */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Create New Event</h2>

            <div>
              <Label>Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <Label>Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div>
              <Label>Location</Label>
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <Button
              onClick={handleCreate}
              className="gold-gradient text-black hover:opacity-90"
            >
              Create Event
            </Button>
          </Card>

          {/* ================= Event List ================= */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Your Events</h2>

            {loading ? (
              <p>Loading events...</p>
            ) : events.length === 0 ? (
              <p>No events yet.</p>
            ) : (
              <div className="space-y-4">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="border rounded-md p-4 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.date).toLocaleDateString()} —{" "}
                        {event.location}
                      </p>
                    </div>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(event.id)}
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </section>
    </main>
  );
}
