// The round profile picture next to "Profile", on every page.

const avatar = document.querySelector("#avatar");

// Without a picture, the first letter of the username is shown.
export function showAvatar(profile) {
  if (profile.profilePicture === null) {
    avatar.replaceChildren(profile.username[0].toUpperCase());
    return;
  }
  const image = document.createElement("img");
  image.src = profile.profilePicture;
  image.alt = "";
  avatar.replaceChildren(image);
}
