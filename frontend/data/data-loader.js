// Auto-generated: merges all topic SECTIONS arrays
window.SECTIONS = [];
[SECTIONS_home, SECTIONS_algebra, SECTIONS_geometry, SECTIONS_number_theory, SECTIONS_combinatorics, SECTIONS_roadmap, SECTIONS_probability].forEach(function(arr) {
  if (Array.isArray(arr)) {
    SECTIONS.push(...arr);
  } else {
    console.error('SECTIONS array not defined:', arr);
  }
});
