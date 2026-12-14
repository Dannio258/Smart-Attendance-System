export default function Navbar() {
  return (
    <nav className="py-4 border-text flex border-b-2 items-center">
      <h1 className="text-text-muted mr-auto text-2xl">NTI Gymnasiet Södertörn</h1>
      <button className="bg-surface text-background ml-auto rounded-md px-4 py-2">
        Login
      </button>
    </nav>
  );
}
