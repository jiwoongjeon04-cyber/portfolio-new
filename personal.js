/*
  PERSONAL WORKS — drawings, paintings, animations and other personal pieces.

  Each section has a title and a list of pieces.
  A piece:  { src: "personal/drawing/file.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2023" }
  home: "small image" also puts the piece on the home screen with the works.
  Only src is required. Images (jpg, png, gif) and videos (mp4) both work.
  Put the files in the personal/ folder. Newest pieces first.
  A section with no pieces yet shows "Coming soon".
*/
window.PERSONAL = [
  { title: "Animation", pieces: [
    { src: "personal/animation/vibing.gif", title: "Vibing", home: "personal/animation/vibing.gif" }, // the artist's original GIF, unchanged
  ] },
  { title: "Drawing", pieces: [
    // size = the real sheet (4-jeol, 394 × 545 mm = 15.5 × 21.5 in); the photo is cropped to the paper edge. Sizes are in inches.
    { src: "personal/drawing/untitled-2023.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2023" },
    { src: "personal/drawing/brothership.jpg", title: "Brothership", medium: "Colored pencil and watercolor", size: "14.6 × 14.6 in", year: "2022" },
    { src: "personal/drawing/nostalgia.jpg", title: "Nostalgia", medium: "Pen, watercolor, and ink on illustration board", size: "12.6 × 20.1 in", year: "2022" },
    { src: "personal/drawing/emptiness-in-repetitive-lifetime.jpg", title: "Emptiness in Repetitive Lifetime", medium: "Pen and marker on wooden panel", size: "13 × 17.7 in", year: "2021" },
    { src: "personal/drawing/untitled-2018.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2018", home: "personal/thumb/untitled-2018.jpg" },
  ] },
  { title: "Painting", pieces: [
    { src: "personal/painting/january-1st.jpg", title: "January 1st", medium: "Oil on canvas", size: "51.2 × 38.2 in", year: "2022", home: "personal/thumb/january-1st.jpg" },
  ] },
];
