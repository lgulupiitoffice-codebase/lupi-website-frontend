import { useEffect, useState } from "react";
import {
  getAnnouncements,
  type Announcement,
} from "@/axios/announcement/annoucement-api";

export default function AllAnnouncement2() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getAnnouncements();

        setAnnouncements(response.data);
      } catch (error) {
        console.error("Failed to fetch announcements:", error);
        setLoading(true);
        setError("Failed to load announcements.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <section
      id="all-announcements"
      className="relative flex min-h-screen w-full flex-col bg-white text-slate-800 overflow-hidden pt-28 pb-20 items-center justify-center"
    >
      {/* ================= 1. BACKGROUND PATTERN & AMBIENT GLOW ================= */}
      <div
        className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M19 19V11h2v8h8v2h-8v8h-2v-8h-8v-2h8z' fill='%200edb91' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Header */}

        {/* Square Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((data) =>
            loading ? (
              <div className="w-40 h-40 border bg-amber-300 rounded-2xl">
                <h1>{error}</h1>
              </div>
            ) : (
              <div
                key={data._id}
                className="w-full border rounded-2xl h-50 flex flex-col"
              >
                <img
                  src={data.optimizedImageUrl ?? data.imageUrl ?? undefined}
                  className="object-cover h-40 w-full"
                  alt={data.title}
                />

                <div className="">
                  <h1 className="font-bold text-2xl text-center">
                    {data.title}
                  </h1>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
