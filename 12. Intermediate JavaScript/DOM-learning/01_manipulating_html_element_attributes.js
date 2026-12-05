document.querySelector("a");
// Output: <a href="https://www.google.com" style="color: yellow;">Google</a>
/* 
- returns the exact html first matching element 
*/


document.querySelector("a").attributes;
/* 
- This will give all the current attached attribute to this HTML element - (a)

Output: NamedNodeMap {0: href, 1: style, href: href, style: style, length: 2}
*/

document.querySelector("a").getAttribute("href");

/* 
- Used to get or read the value of an HTML attribute.
- Like in here the HTML attribute is href. So it will return sorry https://www.google.com
'https://www.google.com'
*/

document.querySelector("a").setAttribute("href", "https://www.youtube.com/");

/* 
-- So, to get which values are used in that attribute, we use getAttribute(). to set new values to that attribute, we can use setAttribute() there.

-- But to set attribute we need two parameters there. One for which attribute do you want to change? And one for what exactly do you want to change?
*/