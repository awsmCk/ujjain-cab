export const PHONE = "+919174356467"
export const PHONE_DISPLAY = "+91 91743 56467"
export const WHATSAPP = "https://wa.me/919174356467"

export function waLink(message: string) {
  return `https://wa.me/919174356467?text=${encodeURIComponent(message)}`
}

export const fleet = [
  {
    name: "Swift Dzire",
    type: "Sedan",
    capacity: "4 Seater",
    ac: true,
    price: "₹10/km onwards",
    image: "/car-dzire.png",
  },
  {
    name: "Maruti Ertiga",
    type: "MPV",
    capacity: "6 Seater",
    ac: true,
    price: "₹13/km onwards",
    image: "/car-ertiga.png",
  },
  {
    name: "Innova Crysta",
    type: "SUV",
    capacity: "7 Seater",
    ac: true,
    price: "₹16/km onwards",
    image: "/car-innova.png",
  },
]

export const packages = [
  {
    title: "Ujjain Darshan",
    image: "/pkg-ujjain.png",
    price: "₹2,500",
    duration: "1 Day",
    seats: "Up to 7",
    covers: ["Mahakaleshwar", "Kal Bhairav", "Harsiddhi Mata", "Ram Ghat"],
  },
  {
    title: "Ujjain to Omkareshwar",
    image: "/pkg-omkareshwar.png",
    price: "₹3,500",
    duration: "1 Day",
    seats: "Up to 7",
    covers: ["Omkareshwar Jyotirlinga", "Mamleshwar", "Narmada Ghats"],
  },
  {
    title: "Ujjain to Maheshwar",
    image: "/pkg-maheshwar.png",
    price: "₹4,000",
    duration: "1 Day",
    seats: "Up to 7",
    covers: ["Maheshwar Fort", "Ahilya Ghat", "Narmada Aarti"],
  },
  {
    title: "Pachmarhi Hill Trip",
    image: "/pkg-pachmarhi.png",
    price: "₹4,500",
    duration: "2 Days",
    seats: "Up to 7",
    covers: ["Bee Falls", "Jatashankar", "Pandava Caves", "Dhoopgarh"],
  },
  {
    title: "Airport Transfers",
    image: "/pkg-airport.png",
    price: "₹2,000",
    duration: "24/7",
    seats: "Available",
    covers: ["Indore Airport", "Bhopal Airport", "On-time guarantee"],
  },
]

export const reviews = [
  {
    name: "Rajesh Sharma",
    city: "Indore",
    text: "Booked a cab for Mahakal darshan. Driver was punctual, polite and the car was spotless. Highly recommended!",
  },
  {
    name: "Priya Verma",
    city: "Bhopal",
    text: "Smooth Omkareshwar trip with my family. Comfortable Innova and very fair pricing. Will book again.",
  },
  {
    name: "Amit Patel",
    city: "Ahmedabad",
    text: "Reliable airport pickup at midnight from Indore. Felt safe the whole way. Great service, thank you!",
  },
]
