function requiresResolvedEvents(data) {
  return ['primary_canon', 'working_canon'].includes(data.canon_tier || data.metadata?.canon_tier) ||
    [data.status, data.metadata?.status].includes('canonical');
}

function missingEventList(data) {
  const chronology = data.timeline?.chronology;
  if (!Array.isArray(chronology) || chronology.length < 3) return false;
  if (!requiresResolvedEvents(data) && [data.canon_tier, data.status, data.metadata?.status].includes('deprecated')) return false;
  return !Array.isArray(data.events) || !data.events.some(event => event?.id);
}

const EVENT_LIST_MESSAGE = 'A chronology with three or more entries requires a manuscript events list with event IDs.';

module.exports = { requiresResolvedEvents, missingEventList, EVENT_LIST_MESSAGE };
