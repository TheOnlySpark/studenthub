function switchStyle()
{
   let theme = document.getElementById('theme');
   let mode = document.getElementById("mode");
   if(theme.getAttribute('href') == 'light.css')
   {
    theme.setAttribute('href','dark.css');
   }
   else
   {
    theme.setAttribute('href','light.css');
   }
   if(theme.getAttribute('href') == 'light.css')
   {
       mode.innerHTML = "🌙";
   }
   else
   {
       mode.innerHTML = "☀";
   }
   
}


