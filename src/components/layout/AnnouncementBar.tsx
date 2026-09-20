export function AnnouncementBar() {
  const message =
    process.env.NEXT_PUBLIC_ANNOUNCEMENT ||
    'Free UK shipping on orders over £50 | Handwoven, ethically sourced';
  return (
    <div role="region" aria-label="Announcements" className="bg-brand-green text-white text-center py-2 text-sm font-medium tracking-wide leading-normal">
      {message}
    </div>
  );
}
