function switchStyle()
{
   let theme = document.getElementById('theme');
   
   if(theme.getAttribute('href') == 'light.css')
   {
    theme.setAttribute('href','dark.css');
    theme.innerHTML = "☀"

   }
   else
   {
    theme.setAttribute('href','light.css');
    theme.innerHTML = "🌙"
   }
}

function warning()
{
   alert("Warning");
}

