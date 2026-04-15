export default function Contact() {
  return (
    <section className="space-y-3">
      <h2 className="text-3xl font-bold text-blue-600">Contact</h2>

      <div className="text-slate-800 space-y-1">
        <p><b>Email:</b> vinz.estayo@email.com</p>
        <p><b>Location:</b> Philippines</p>
        <p><b>Phone:</b> (Add your number)</p>
      </div>

      <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
        Send Message
      </button>
    </section>
  );
}