export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <h1 className="text-4xl font-bold mb-6 text-primary">Contact Us</h1>
      <p className="mb-6">We would love to hear from you. Reach out anytime:</p>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="p-3 border rounded dark:bg-dark dark:border-gray-700" />
        <input type="email" placeholder="Your Email" className="p-3 border rounded dark:bg-dark dark:border-gray-700" />
        <textarea placeholder="Your Message" className="p-3 border rounded dark:bg-dark dark:border-gray-700"></textarea>
        <button type="submit" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-orange-500">
          Send Message
        </button>
      </form>
    </div>
  );
}