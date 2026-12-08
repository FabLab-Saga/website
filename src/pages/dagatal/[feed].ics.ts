import type { APIRoute } from 'astro';
import { publicCalendar } from '../../lib/dagatal/public-data';
import { addDays, feedSlug } from '../../lib/dagatal/calendar';
import { calendarFeed } from '../../lib/dagatal/feed';
export function getStaticPaths() {
  const { cats } = publicCalendar();
  return ['fablab-saga', ...cats.map((c) => feedSlug(c.name))].map((feed) => ({
    params: { feed },
  }));
}
export const GET: APIRoute = ({ params }) => {
  const { events, cats, closures, horizon } = publicCalendar(),
    cat = cats.find((c) => feedSlug(c.name) === params.feed);
  return new Response(
    calendarFeed(
      cat?.name ?? 'Fab Lab Saga',
      cat ? events.filter((e) => e.cat === cat.id) : events,
      closures,
      addDays(horizon, -1),
    ),
    { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } },
  );
};
