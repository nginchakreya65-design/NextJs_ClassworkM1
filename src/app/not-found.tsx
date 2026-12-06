import Image from "next/image";

export default function NotFound() {
  return (
    <div>
      <Image
        src="/notfound.jpg"
        alt="not-found"
        width={900}
        height={900}
        className="block mx-auto"
      />
    </div>
  );
}