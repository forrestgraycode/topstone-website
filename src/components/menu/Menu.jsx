import "./menu.css";

const menuData = {
  "Soups & Salads": [
    { title: "Clam Chowder", price: "$6.99", desc: "Classic New England chowder." },
    { title: "Classic Chili", price: "$7.99", desc: "Our signature house-made chili served with tortilla chips." },
    { title: "Garden Salad", price: "$8.99", desc: "Mixed greens topped with cucumbers, grape tomatoes, green peppers and carrots. Add Chicken($6.00), Ahi Tuna($7.00), Grilled Shirmp($6.00) or Fresh Tuna($5.00)." },
    { title: "Classic Caesar Salad", price: "$8.99", desc: "Crisp romaine lettuce, fresh parmesan cheese, garlic croutons and classic Caesar dressing. Add Chicken($6.00), Ahi Tuna($7.00), Grilled Shirmp($6.00) or Fresh Tuna($5.00)." },
    { title: "Ahi Tuna Asian Salad", price: "$15.99", desc: "Ahi Tuna or Grilled chicken, mixed greens, mandarin oranges, grape tomatoes, cucumbers, carrots, scallions and asian noodles served with a side of cucumber wasabi dressing." },
    { title: "Southwestern Chicken Salad", price: "$15.99", desc: "Romaine topped with carrots, cucumbers, avocado and black beans served with seasoned chicken breast, tortilla strips and chipotle ranch." },
    { title: "Cobb Salad", price: "$15.99", desc: "Chopped romaine, chicken, avocado, hardboiled egg, bacon, red onion, cherry tomato and blue cheese crumbles." }
  ],
  "Baskets To Share": [
    { title: "Classic French Fries", price: "$5.50", desc: "Served with a side of ketchup." },
    { title: "Onion Rings", price: "$6.50", desc: "Served with a side of ranch or BBQ sauce." },
    { title: "Seasoned Fries", price: "$6.50", desc: "Served with a side of chipotle ranch." },
    { title: "Jalapeno Poppers", price: "$8.95", desc: "Served with a side of ranch." }
  ],
  "Appetizers": [
    { title: "Fried Pickles", price: "$11.95", desc: "Basket of deep fried pickles served with chipotle ranch." },
    { title: "Tater Tot Barrels", price: "$12.95", desc: "5 Jumbo tater tots stuffed with bacon and chive, drizzled with ranch." },
    { title: "Warm Bavarian Pretzels", price: "$12.95", desc: "Hearty serving of 5 pretzel sticks with a homemade beer cheese sauce and honey mustard." },
    { title: "Jumbo Chicken Wings", price: "(8)$12.95 / (16)$19.95", desc: "Buffalo, Honey Hot, Garlic Parmesan, Smokey BBQ, Sesame Teriyaki, Kickin' Bourbon." },
    { title: "Philly Eggrolls", price: "$12.95", desc: "Roast beef, mushrooms, peppers and American cheese in a crispy golden eggroll served with chipotle ranch." },
    { title: "Boneless Wings w/ Fries", price: "$15.95", desc: "Freshly battered chicken tenderloins fried to perfection and tossed in the sauce of your choice. Served with blue cheese." },
    { title: "Chicken Quesadilla", price: "$14.95", desc: "Chicken, diced tomatoes, diced scallions and cheddar jack cheese. Veggie option also available." },
    { title: "Nachos w/ Chili or Chicken", price: "$16.00 / (No Protein)$13.00", desc: "Tortilla chips, cheddar cheese, diced tomatoes, jalapenos and scallions served with sour cream and salsa." }
  ],
  "Burgers & Dogs": [
    { title: "Hot Dog", price: "$6.75", desc: "9-inch Hummel dog served on a New England style bun. Add Kraut($5.00), Chili($2.00), Cheese($1.00), or Fries($2.00)." },
    { title: "Chili Cheese Dog", price: "$11.95", desc: "Hummel dog topped with house-made chili and melted cheddar cheese." },
    { title: "Chipotle Burger", price: "$15.95", desc: "6oz. Angus burger, melted cheddar jack, avocado, lettuce and tomato with a house-made chipotle mayo." },
    { title: "Cheeseburger", price: "$14.95", desc: "6oz. Anugs burger or veggie burger, melted American cheese, lettuce and tomato served on a brioche bun. Add bacon($2.00)." },
    { title: "Truffle Burger", price: "$15.95", desc: "6oz. Angus burger, melted cheese, arugula, fried onion strings and truffle aioli on a toasted brioche bun." }
  ],
  "Sandwiches & Wraps": [
    { tile: "Half Sandwich & Cup of Soup", price: "$11.95", desc: "Turkey, Ham, BLT or Tuna Salad served on your choice of bread with lettuce and tomato." },
    { tile: "Roast Beef Sandwich", price: "$15.95", desc: "Freshly sliced roast beef on a brioche roll with swiss cheese, horseradish sauce, lettuce and tomato." },
    { tile: "Classic Corned Beef Ruben", price: "$14.95", desc: "Warm corned beef or turkey, melted swiss, sauerkraut and thousand island dressing served on rye bread." },
    { tile: "Veggie Wrap", price: "$12.95", desc: "Cucumbers, red onion, red peppers, tomatoes, green peppers, hummus and feta cheese drizzled in balsamic." },
    { tile: "BBQ Chicken Wrap", price: "$14.95", desc: "Crispy or grilled chicken tossed in sweet and smokey BBQ sauce, shredded romaine and diced tomatoes." },
    { tile: "Chicken Bacon Avocado Ranch Sandwich", price: "$15.95", desc: "Grilled chicken breast on a brioche bun served with bacon, ranch dressing, avocado, lettuce and tomato." },
    { tile: "Classic BLT", price: "$12.95", desc: "Thick cut bacon, lettuce, tomato and mayo served on your choice of bread." },
    { tile: "Deli Sandwich", price: "$12.95", desc: "Turkey, Ham or Tuna Salad on your choice of bread with lettuce and tomato." },
    { tile: "Philly Cheesesteak", price: "$15.95", desc: "Shaved roast beef, peppers, onion and mushrooms smothered in melted American cheese." },
    { tile: "Buffalo Chicken Wrap", price: "$14.95", desc: "Crispy or grilled chicken, grape tomatoes, chopped celery, romaine and bleu cheese dressing." },
    { tile: "Chicken Caesar Wrap", price: "$14.95", desc: "Grilled chicken, caesar dressing, shredded romain and shaved parmesan." }
  ],
  "Fresh Catch Entrees": [
    { title: "Maryland Crab Cakes", price: "$12.95", desc: "3 Large crab cakes topped with chipotle aioli and served with a side of cole-slaw." },
    { title: "Fish & Chips", price: "$18.95", desc: "Battered and fried cod fillets served over french fries with a side of cole-slaw and tartar sauce." },
    { title: "Shrimp Avocado Wrap", price: "$15.95", desc: "Large tortilla wrap with fresh shrimp, avocado, cucumber, lettuce and lemon-dill aioli." },
    { title: "Fish Sandwich", price: "$15.95", desc: "Fresh lightly battered cod fillet fried to perfection, lettuce, tomato, and tartar sauce served on a hard roll. Your choice of side." }
  ],
  "Desserts": [
    { title: "Fried Oreos", price: "$6.99", desc: "Served with a chocolate syrup drizzle and whipped cream." },
    { title: "Brownie Ice Cream Sundae", price: "$6.99", desc: "Warm brownie topped with vanilla ice cream, chocolate sauce and whipped cream." }
  ]
};

const Menu = () => {
  return (
    <div className="menu-master-container">
      <div className="menu-hero">
        <h1 className="menu-title">Our Menu</h1>
        <p className="menu-subtitle">
          Fresh favorites, shareable bites, and hearty entrees for every appetite.
        </p>
      </div>

      <div className="menu-sections">
        {Object.entries(menuData).map(([category, items]) => (
          <section key={category} className="menu-section">
            <div className="menu-section-header">
              <h2>{category}</h2>
            </div>

            <div className="menu-items">
              {items.map((item, index) => (
                <div className="menu-item-card" key={index}>
                  <div className="menu-item-top-row">
                    <h3 className="menu-item-title">{item.title || item.tile}</h3>
                    <span className="menu-item-price">{item.price}</span>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Menu;