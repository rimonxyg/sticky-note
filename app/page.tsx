export default function Home() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">StickyTask</h1>
      <p className="text-lg text-stone-600">A minimal sticky note task tracker.</p>
      <div className="mt-8 p-6 bg-yellow-200 shadow-md transform -rotate-2 w-64 h-64 flex flex-col justify-between">
        <p className="font-semibold text-lg">Hello World!</p>
        <span className="text-sm text-stone-600">Due: Soon</span>
      </div>
    </main>
  );
}
