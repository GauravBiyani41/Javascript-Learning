//URL:https://www.amazon.in/
//tagname ==> input ,img
//id ==> #icp-nav-flyout
//class ==> div.nav-search-field
//Universal selector ==>#nav-xshop-container *
//Grouping of CSS selectors :==> #glow-ingress-line1, #glow-ingress-line2 ,#nav-packard-glow-loc-icon
//Compund CSS selector :==> div#nav-main.nav-sprite

//CSS combinators
//descendant combinator==>#icp-nav-flyout button.nav-flyout-button

//Child combinator ==>#nav-tools>#icp-nav-flyout>button ,div.nav-right>#nav-tools

//Adjustent sibling combinator :+ ===>Purpose: Select a matching element immediately
// following another element, provided both share the same parent.
// ==>div#nav-tools div+div , #icp-nav-flyout a + button

//General sibling combinator ==> ~ ===>
//Select all matching siblings appearing after the specified element, provided 
//they share the same parent.
//#nav-tools> #icp-nav-flyout ~ a

//CSS Attribute selector 
//A CSS Attribute Selector is used to identify HTML elements based on their 
//attribute names or attribute values.
//Attribute exact match :==> [aria-label="Search Amazon.in"]
//Attribute starts with:==> a[id^=nav-hamburger]
//Attribute ends with :==>a[id$=menu]
//Attribute contains:==>a[id*=hamburger]

//combination of combinator and css attribute selector 
//div[id^="p_n_pct"]>div[id$="tax-title"]
//div[id^="p_n_pct"] div[id$="tax-title"]
//div[id^="p_n_pct"] div[id$="tax-title"] +ul


//Pagination
//div[aria-label=pagination] ==>Identify entire pagination
//div[aria-label=pagination] li ==>Descendant combinator ==>all list of the pages items
//Selecting the previous button ==> .s-pagination-previous
//.s-pagination-next ===>Selection of the next button
//.s-pagination-container a ==>all anchor tags
//.s-pagination-selected ==>currently selected page
//Disabled previous control ==>.s-pagination-previous[aria-disabled="true"]
//ll disabled pagination items	.s-pagination-container .s-pagination-disabled

//CSS Pseudo-classes and Positional Selectors
//:nth-of-type()
//The :nth-of-type() pseudo-class selects an element based on its position among
//siblings having the same HTML tag name.
//The nth-child() pseudo-class identifies an element based on its overall position
//among its siblings, irrespective of their tag names.

//The nth-of-type() pseudo-class identifies an element based on its position among 
//siblings having the same HTML tag name.

//:nth-child(22 of div[role="listitem"]) h2
//#nav-xshop-container li:nth-child(1)
//div#nav-xshop ul>li==>listing all the list items
//div#nav-xshop ul>li:last-child ==>searching the last element 
//div#nav-xshop ul>li:first-child ==>locating the first element
//div#nav-xshop ul>li:nth-child(25) ==>locating the 25 number of the element
//div#nav-xshop ul>li:first-of-type
//div#nav-xshop ul>li:last-of-type
//div#nav-xshop ul>li:nth-of-type(11)

//Differences :==>
//div#nav-xshop ul:nth-child(2) ==>matches 
//div#nav-xshop ul:nth-child(1)==>not matches
//div#nav-xshop script:nth-child(1) ==>matches as the first child
//div#nav-xshop script:nth-of-type(2) ==>matches with second script
//div#nav-xshop script:nth-child(3) ==>matches with 2nd script as the 3rd child 

//user input [Template Literal]
//let position = 2;
//`:nth-child(${position} of div[role="listitem"]) h2`
//let pos=3;
//let selector = `div#nav-xshop script:nth-child(${pos})`
//console.log(selector)

//Using prompt to take user input
//let position = Number(prompt("Enter the product position"));

//let selector = `:nth-child(${position} of div[role="listitem"]) h2`;

//console.log(selector);

//Using dynamic attribute selector 
//let role = "listitem";
//`div[role="${role}"]`

/*using the function 
//function getSelector(position)
{
return `:nth-child(${position} of div[role="listitem"]) h2`
}

getSelector(10);
getSelector(11);
getSelector(7);

*/

//Best CSS selector practices
//1. Prefer stable attributes. Order of preference: data-testid / data-qa, then id,
// then name, then aria-label, then type.

//2.Avoid dynamic IDs and classes. IDs like input_83921 or css-1x2y3z change on every
//  build or page load. If the first part is stable, use a partial match:

//3. Keep selectors short. Fewer parts means fewer things that can break.

//4.Avoid position-based selectors (nth-child, :first-child) unless the position is 
// the actual requirement. When the layout changes, they select the wrong element.

//5. Avoid styling classes. Classes like .mt-4, .text-center, .px-2 
// (Bootstrap/Tailwind) are for design, not identification, and they change when the 
// design changes.

//6. Don't use * or a bare tag name alone. div or input matches too many elements. 
// Always narrow it down.

//7. Use > when you mean a direct child. It is more precise and faster than a 
// descendant space.

//8.Don't over-qualify. div#email is worse than #email, because an ID is 
// already unique.

//Handling of the Regex==>Regular Expression
//div[id^="nav-link-ac"]
//div[id$="link-accountList"]
//div[id*="link-acc"]
//a[id^="nav-"][id$="-menu"]