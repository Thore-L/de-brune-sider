export default function AboutPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6 text-[var(--color-text-light)]">
      {/* Title */}
      <div className="mt-4">
        <h1 className="text-h1 font-normal">About</h1>
      </div>

      {/* Info Card */}
      <div className="mt-8 rounded-2xl bg-[var(--color-bg-surface)] p-8 text-[var(--color-text-dark)] shadow">
        <p className="text-h3 font-normal leading-snug">
          De Brune Sider is a purely hobby-driven project and is not operated
          for profit.
          <br />
          <br />
          The purpose of this website is to celebrate and preserve bodega
          culture.
          <br />
          <br />
          For contact, please write to{" "}
          <a
            href="mailto:debrunesider@proton.me"
            className="underline"
          >
            debrunesider@proton.me
          </a>
        </p>
      </div>
    </div>
  );
}
