import { AnimatePresence, motion } from "framer-motion";
import Image from "@/assets/events/blood.jpg";
import { FaCalendarAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import type { Event } from "@/axios/events/event-api";
type AnnouncementModalProps = {
  closeEventModal: () => void;
  event?: Event;
};
export default function AnnouncementModal({
  event,
  closeEventModal,
}: AnnouncementModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-200 max-w-3xl rounded-3xl bg-white shadow-2xl border border-slate-100 max-h-[90vh] min-h-[60vh] z-60 overflow-y-auto "
        >
          <div
            className="h-70 bg-cover bg-center w-full "
            style={{
              backgroundImage: `url(${event?.optimizedImageUrl ?? event?.imageUrl ?? ""})`,
            }}
          ></div>
          <div className="p-5">
            <h1 className="font-bold text-2xl ">{event?.title}</h1>
            <p className="flex items-center gap-2">
              <FaCalendarAlt />
              <span>
                {event?.date
                  ?.map((date) =>
                    new Date(date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }),
                  )
                  .join(" - ")}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <FaLocationDot />
              <span>{event?.location}</span>
            </p>

            <div>
              {event?.contact?.map((contact) => (
                <p key={contact._id}>
                  {contact.person} - {contact.number}
                </p>
              ))}
            </div>
            <p className="text-center">{event?.desc}</p>

            <button
              onClick={closeEventModal}
              className="px-3 py-3 rounded-2xl bg-amber-200 absolute bottom-5 left-1/2  -translate-x-1/2"
            >
              Close Event Details
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
