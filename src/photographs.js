// Several camera originals lack orientation metadata. A quarter turn keeps
// their original pixels intact in both the grid and the full-screen viewer.
export const photographs = [
  ['/work/photo9.jpg', 'Circle of light', 'Weddings', 'A bride and groom framed by a ring of light in the woods'],
  ['/work/album9.jpeg', 'Jigyansh & Nikita', 'Portraits', 'A couple in navy and pink standing in soft window light'],
  ['/work/album3.jpeg', 'Petal shower', 'Haldi', 'The couple laughing on a stage covered in yellow petals'],
  ['/work/photo6.jpg', 'Under the trees', 'Pre-wedding', 'A couple resting head to head on a forest floor'],
  ['/work/album8.jpeg', 'A quiet moment', 'Weddings', 'Jigyansh and Nikita looking at each other in the aisle'],
  ['/work/photo4.jpg', 'After sunset', 'Weddings', 'A newlywed couple beneath an orange and purple sky'],
  ['/work/album4.jpeg', 'Side by side', 'Portraits', 'A candid portrait in the aisle with the bride in profile', true],
  ['/work/photo10.jpg', 'Marigold & rose', 'Pre-wedding', 'A couple dressed in yellow on grass scattered with rose petals'],
  ['/work/album1.jpeg', 'On the dance floor', 'Haldi', 'The couple dancing in sunglasses with henna on their hands'],
  ['/work/album10.jpeg', 'Evening light', 'Portraits', 'A portrait beneath the lights at the end of the aisle', true],
  ['/work/album7.jpeg', 'In the aisle', 'Portraits', 'The pair posing between rows of wooden pews', true],
  ['/work/album2.jpeg', 'All smiles', 'Haldi', 'The groom in sunglasses celebrating on the haldi stage', true],
  ['/work/photo1.jpg', 'Open fields', 'Weddings', 'A bride and groom embracing in an open field at sunset'],
  ['/work/album6.jpeg', 'In full bloom', 'Haldi', 'Nikita and Jigyansh surrounded by pink and white flowers'],
  ['/work/photo5.jpg', 'Colour in the air', 'Pre-wedding', 'A couple walking together through clouds of blue and pink smoke'],
].map(([src, title, category, alt, sideways]) => ({src, title, category, alt, sideways}))