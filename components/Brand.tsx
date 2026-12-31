import Image from 'next/image';
export function Brand() {
  return (
    <header className="brand">
      <div className="logo">
        <Image src="/assets/lumis-logo.png" alt="Lumis Dental Laboratory" width={1254} height={1254} priority unoptimized />
      </div>
    </header>
  );
}
