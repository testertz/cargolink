export const IMAGES = {
  hero: 'https://images.pexels.com/photos/11146455/pexels-photo-11146455.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroAlt: 'Cargo aircraft being loaded at an airport tarmac',
  air: 'https://images.pexels.com/photos/40118381/pexels-photo-40118381.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  airAlt: 'Cargo aircraft on the airport tarmac during early morning',
  sea: 'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  seaAlt: 'Container ship loaded with containers at sunset',
  customs: 'https://images.pexels.com/photos/39621567/pexels-photo-39621567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  customsAlt: 'Night view of a busy industrial port with cargo ships',
  warehouse: 'https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  warehouseAlt: 'Workers handling a package in a spacious warehouse',
  doorToDoor: 'https://images.pexels.com/photos/11087837/pexels-photo-11087837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  doorToDoorAlt: 'Semi-truck driving on a highway through mountains',
  containers: 'https://images.pexels.com/photos/9716365/pexels-photo-9716365.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  containersAlt: 'Aerial view of stacked cargo containers at a shipping yard',
  portDay: 'https://images.pexels.com/photos/31244440/pexels-photo-31244440.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  portDayAlt: 'Container port with cranes and ships against a blue sky',
  team: 'https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  teamAlt: 'Diverse group of professionals in a meeting',
  auth: 'https://images.pexels.com/photos/7519246/pexels-photo-7519246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  authAlt: 'Aerial shot of colorful cargo containers in a logistics hub',
  contact: 'https://images.pexels.com/photos/24244234/pexels-photo-24244234.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  contactAlt: 'Aerial view of a busy cargo port with stacked containers',
  careers: 'https://images.pexels.com/photos/36878025/pexels-photo-36878025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  careersAlt: 'Industrial warehouse with steel pipes on shelves',
};

export function img(id: string): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;
}
