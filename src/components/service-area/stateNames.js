/**
 * Mapeo de códigos de estado (TopoJSON/Highcharts) a nombres en español.
 * Incluye las 32 entidades federativas de México.
 */
export const STATE_NAMES = {
  "mx-ag": "Aguascalientes",
  "mx-bc": "Baja California",
  "mx-bs": "Baja California Sur",
  "mx-cm": "Campeche",
  "mx-cs": "Chiapas",
  "mx-ch": "Chihuahua",
  "mx-df": "Ciudad de México",
  "mx-cl": "Coahuila",
  "mx-col": "Colima",
  "mx-dg": "Durango",
  "mx-gj": "Guanajuato",
  "mx-gr": "Guerrero",
  "mx-hg": "Hidalgo",
  "mx-jal": "Jalisco",
  "mx-mx": "México",
  "mx-mi": "Michoacán",
  "mx-mo": "Morelos",
  "mx-na": "Nayarit",
  "mx-nl": "Nuevo León",
  "mx-oax": "Oaxaca",
  "mx-pue": "Puebla",
  "mx-qt": "Querétaro",
  "mx-qr": "Quintana Roo",
  "mx-sl": "San Luis Potosí",
  "mx-si": "Sinaloa",
  "mx-so": "Sonora",
  "mx-tb": "Tabasco",
  "mx-tam": "Tamaulipas",
  "mx-tl": "Tlaxcala",
  "mx-ve": "Veracruz",
  "mx-yu": "Yucatán",
  "mx-za": "Zacatecas",
};

/**
 * Obtiene el nombre en español del estado a partir de las propiedades del feature.
 * Soporta TopoJSON/Highcharts (hc-key), GeoJSON mexico-leaflet (state_name) y otros.
 * @param {Object} propsOrGeo - geography.properties o el objeto geography completo
 * @returns {string} Nombre del estado en español
 */
export function getStateName(propsOrGeo) {
  if (!propsOrGeo) return "Estado";
  const properties = propsOrGeo.properties ?? propsOrGeo;
  // mexico-leaflet GeoJSON usa state_name (ej. "Distrito Federal", "Guerrero")
  const stateName = properties.state_name ?? properties.name ?? properties.NAME_1;
  if (stateName) {
    return stateName === "Distrito Federal" ? "Ciudad de México" : stateName;
  }
  const key = properties["hc-key"] ?? properties.id;
  if (typeof key === "string" && STATE_NAMES[key.toLowerCase()]) {
    return STATE_NAMES[key.toLowerCase()];
  }
  return "Estado";
}
