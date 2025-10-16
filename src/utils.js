/**
 * The `createPageUrl` function maps logical names to actual routes and handles special cases for
 * donations with event IDs.
 * @param name - The `name` parameter in the `createPageUrl` function is a string representing a
 * logical name used in the code to map to actual routes.
 * @returns The `createPageUrl` function returns a URL based on the logical name provided as an
 * argument. It maps logical names used in the code to actual routes using a Map. If the logical name
 * starts with 'Donations?', it handles the case where additional query parameters are provided and
 * returns a URL with the query parameters appended. Otherwise, it returns the corresponding route from
 * the map or a default route of
 */
export function createPageUrl(name) {
  // Map logical names used in code to actual routes
  const map = new Map([
    ['Map', '/map'],
    ['Events', '/events'],
    ['Donations', '/donations'],
    ['Profile', '/profile'],
    ['CreateEvent', '/create-event'],
  ]);
  if (name && name.startsWith('Donations?')) {
    // Handle Donations?event_id=...
    const query = name.slice('Donations'.length);
    return `/donations${query}`;
  }
  return map.get(name) || '/map';
}
