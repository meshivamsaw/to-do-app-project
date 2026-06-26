const About = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">About TO-DO-APP</h1>

      <p className="text-gray-700 mb-6">
        TO-DO-APP is a simple, fast, and distraction-free task manager built to
        help you stay organized and focused. Add tasks, mark them as done, and
        clear them when you're finished — that's it. No clutter, no setup.
      </p>

      <h2 className="text-xl font-semibold mb-2">Features</h2>
      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>Add, edit, and delete tasks in seconds</li>
        <li>Mark tasks as complete with a single click</li>
        <li>Clean, responsive UI powered by Tailwind CSS</li>
        <li>Your tasks stay saved in your browser</li>
      </ul>

      <h2 className="text-xl font-semibold mb-2">Built With</h2>
      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>React 19</li>
        <li>Vite</li>
        <li>Tailwind CSS</li>
        <li>React Router</li>
      </ul>

      <h2 className="text-xl font-semibold mb-2">Why this app?</h2>
      <p className="text-gray-700">
        Most to-do apps try to do too much. This one focuses on the basics —
        capture what you need to do, get it done, and move on with your day.
      </p>
    </section>
  )
}

export default About