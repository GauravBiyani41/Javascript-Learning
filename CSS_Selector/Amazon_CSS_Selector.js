//URL:https://www.amazon.in/
//id ==> #icp-nav-flyout
//class ==> div.nav-search-field

//CSS combinators
//descendant combinator==>#icp-nav-flyout button.nav-flyout-button

//Child combinator ==>#nav-tools>#icp-nav-flyout>button ,div.nav-right>#nav-tools

//Adjust sibling combinator :+ ===>Purpose: Select a matching element immediately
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