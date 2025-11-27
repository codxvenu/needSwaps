'use client';

export default function Page() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundImage: "url('https://nocash.cc/needswap/img/download.png')",
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top center',
        backgroundColor: '#000000',
      }}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
    ></div>
  );
}