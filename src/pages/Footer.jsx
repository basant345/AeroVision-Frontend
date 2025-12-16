export default function Footer() {
  return (
    <footer className="bg-white text-black text-center py-4 mt-16 shadow-inner">
      <p className="text-sm font-medium">
        © {new Date().getFullYear()} Kuldeep Rautela, IIT Indore. All rights reserved.
      </p>
    </footer>
  );
}
