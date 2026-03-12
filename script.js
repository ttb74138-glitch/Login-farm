document.addEventListener('DOMContentLoaded', () => {
    const character = document.querySelector('.animated-character');
  
    // Add hover effect to the character
    character.addEventListener('mouseover', () => {
      character.style.transform = 'scale(1.2)';
    });
  
    character.addEventListener('mouseout', () => {
      character.style.transform = 'scale(1)';
    });
  });