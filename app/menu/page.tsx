import type { Metadata } from 'next';
import Image from 'next/image';
import { Edu_VIC_WA_NT_Beginner } from 'next/font/google';
import Link from 'next/link';
import { AutoplayCarousel } from '@/components/ui/autoplay-carousel';
import { MenuItem } from '@/types/menu';
import { Fragment } from 'react';
import { FallbackImage } from '@/components/ui/fallback-image';

const edu_vic_wa_nt_beginner = Edu_VIC_WA_NT_Beginner({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Menu - Kable's Kitchen",
  description: 'Home-cooked meals made with love and quality ingredients',
};

export default async function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <div className="p-24 py-16">
        <div className="flex items-center justify-center lg:justify-between lg:gap-16 flex-wrap">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="kableskitchen logo"
              width={300}
              height={300}
            />
          </Link>
          <div className="flex flex-col items-center lg:items-end justify-center gap-4 mt-6 lg:mt-0">
            <p
              className={`text-3xl ${edu_vic_wa_nt_beginner.className} text-lime-800 mt-2 text-center font-semibold italic`}
            >
              Serving delicious takeout in Staunton, Virginia
            </p>
            <p
              className={`text-xl ${edu_vic_wa_nt_beginner.className} mt-2 text-center font-semibold italic`}
            >
              Entrees: $17, Meat Side Dishes: $10, Cakes: $6
            </p>
            <p
              className={`text-xl text-red-500 mt-2 text-center font-semibold italic`}
            >
              To place an order: text, call, or email me at{' '}
            </p>
            <p
              className={`text-xl text-red-500 text-center font-semibold italic`}
            >
              <Link href="tel:5404163450">
                <span className="underline">(540)-416-3450</span>
              </Link>{' '}
              /{' '}
              <Link href="mailto://kablerizzo@hotmail.com">
                <span className="underline">kablerizzo@hotmail.com</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
        {menuItems.map((item, index) => {
          const mediaFirst =
            item.layout === undefined
              ? index % 2 === 0
              : item.layout === 'media-first';

          const corners =
            item.cornerStyle === 'opening'
              ? {
                  media: 'lg:rounded-tr-[160px]',
                  description: 'lg:rounded-bl-[160px]',
                }
              : {
                  media:
                    item.cornerStyle === 'flat-media' || mediaFirst ? '' : '',
                  description: mediaFirst
                    ? 'lg:rounded-l-[160px]'
                    : 'lg:rounded-r-[160px]',
                };

          const mediaTile = (
            <div
              className={`bg-lime-800 p-24 flex items-center justify-center ${corners.media}`}
            >
              {item.media.kind === 'image' ? (
                <div className="max-w-[450px]">
                  <FallbackImage
                    src={item.media.src}
                    alt={item.media.alt}
                    width={450}
                    height={450}
                    className="rounded-lg"
                  />
                </div>
              ) : (
                <AutoplayCarousel images={item.media.images} />
              )}
            </div>
          );

          const descriptionTile = (
            <div className="bg-white lg:bg-lime-800">
              <div className={`p-24 bg-white lg:h-full ${corners.description}`}>
                <h2
                  className={`text-3xl text-red-900 font-semibold ${edu_vic_wa_nt_beginner.className}`}
                >
                  {item.title}
                </h2>
                {item.description}
              </div>
            </div>
          );

          return (
            <Fragment key={item.title}>
              {mediaFirst ? (
                <>
                  {mediaTile}
                  {descriptionTile}
                </>
              ) : (
                <>
                  {descriptionTile}
                  {mediaTile}
                </>
              )}
            </Fragment>
          );
        })}
      </div>
    </main>
  );
}

const menuItems: MenuItem[] = [
  {
    title: "Signora Rizzo's Lasagna",
    media: { kind: 'image', src: '/lasagna.jpeg', alt: 'Lasagna' },
    cornerStyle: 'opening',
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Authentic Roman Lasagna recipe handed down from Grandma Rizzo and
          shared with you! Serves 1-2 people per individual order!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Mouthwatering hand-made noodles, homemade bechamel cream sauce,
          mozzarella cheese, and San Marzano tomatoes from Italy.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Add a generous sized side order of homemade meatballs to complement!
        </p>
        <p className="mt-4">
          <b>Lasagna Directions:</b> Thaw. Bake uncovered at 375 degrees for 35
          minutes.
        </p>
        <p>
          <b>Meatballs:</b> Thaw. Bake covered for about 25-30 minutes.
        </p>
        <p>Let rest for a few minutes before eating.</p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          <b>Lasagna:</b> 00 flour, extra virgin olive oil, eggs, milk,
          vegetable rennet, citric acid, lemons, onions, garlic, San Marzano
          tomatoes, tomato paste, balsamic vinegar, mozzarella cheese, salt,
          pepper, sugar.
        </p>
        <p>
          <b>Meatballs:</b> Local farm beef and pork, eggs, bread, parmesan
          cheese, salt, pepper, garlic, onion powder, salt, pepper, tomatoes,
          tomato paste, olive oil, sugar.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Meatballs Bathed in Roman Red Sauce',
    media: { kind: 'image', src: '/meatballs.png', alt: 'Meatballs' },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Authentic Roman Meatball recipe handed down from Grandma Rizzo and
          shared with you!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Hand-made meatballs packed full of savory flavor and swimming in
          Grandma’s authentic Roman red sauce.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          You will be transported to Italy with every bite!
        </p>
        <p className="mt-4">
          <b>Directions:</b> Thaw. Bake covered at 375 degrees for about 25-30
          minutes. Or put in microwave safe container and heat.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Local beef and pork, eggs, bread, parmesan cheese, salt, pepper,
          garlic, onion powder, salt, pepper, tomatoes, tomato paste, olive oil,
          sugar.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Chicken Pot Pie',
    media: { kind: 'image', src: '/potpie.png', alt: 'Pot Pie' },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Flaky homemade pie crust, local chicken, and wholesome vegetables,
          baked in a sherry cream sauce.
        </p>
        <p className="mt-4">
          <b>Directions:</b> Thaw. Bake uncovered at 400 degrees for 25 minutes.
          Let sit for a few min. before eating.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Chicken, onions, celery, carrots, peas, milk, sherry, butter, flour,
          salt, eggs, pepper, thyme, parsley.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Lentil Cottage Pie',
    media: {
      kind: 'image',
      src: '/veggiecottagepie.png',
      alt: 'Veggie Cottage Pie',
    },
    description: (
      <>
        <p className="text-lg mt-4 font-bold">
          Comforting, hearty cottage pie.
        </p>
        <p className="text-lg text-lime-800 font-bold">or</p>
        <p className="text-lg text-lime-800 font-bold">
          Seasoned lentils & healthy vegetables topped with whipped potatoes
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Thaw. Bake uncovered at 400 degrees for about 25min. or until warm.
          Let rest for a few min. before eating.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          Lentils, carrots, celery, peas, onions, potatoes, garlic, thyme,
          rosemary, tomato paste, red wine, tahini, soy sauce, paprika, olive
          oil, coconut milk, nutritional yeast, balsamic vinegar, Worcestershire
          sauce, salt, pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Garlic Bratwurst cooked with Carmelized Onions',
    media: {
      kind: 'image',
      src: '/bratwurst.png',
      alt: 'Bratwurst',
    },
    description: (
      <>
        <p className="text-lg mt-4 font-bold">
          Flavorful garlic bratwurst from the farm, cooked with golden
          caramelized onions. A perfect meat side dish.
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Thaw. Bake uncovered at 350 degrees for about 25-30 minutes. Or put in
          microwave safe container and heat.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          <b>Pure and simple:</b>
          Local pork, garlic, salt, spices, extra virgin olive oil, sweet
          onions.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Virginia Meatloaf Meal',
    media: {
      kind: 'carousel',
      images: ['/meatloaf.png', '/mash.png', '/greenbeans.png'],
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Moist, traditional meatloaf, buttery hand smashed potatoes topped with
          mushroom herbed gravy, accompanied by mom&apos;s southern green beans.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Every bite will comfort you just like mom&apos;s cooking did!
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Thaw. Bake covered at 350 degrees until warm about 25 minutes or until
          warm.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          Local beef, hand smashed wholesome chunky potatoes, rich green beans
          made from fresh produce (not canned), creamy gravy made from scratch
          (no packets or additives). All hand made using the &quot;long
          cuts&quot; not the short cuts.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Spanakopita',
    media: {
      kind: 'image',
      src: '/spanakopita.png',
      alt: 'Spanakopita',
    },
    description: (
      <>
        <p className="text-lg mt-4 font-bold">
          Layers of crispy phyllo filled with a creamy, gooey, herby spinach and
          feta center. If you love Greek and Italian food, dive right in!
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Thaw. Bake uncovered at 375 degrees for 45 minutes. Let sit for a few
          min. before eating.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          Phyllo pastry, spinach, onion, feta cheese, extra virgin olive oil,
          cottage cheese, garlic, oregano, all-purpose flour, salt, pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Korean BBQ Meal',
    media: {
      kind: 'carousel',
      images: ['/kbbq.png', '/cabbage.png', '/rice.png'],
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          I spent time in Korea when I was in the army, then met Asian friends
          when living abroad. I always loved going to their homes for dinner, so
          hoping to re-create some of those flavors for you! Umami= yum!
        </p>
        <p className="text-lg mt-4 font-bold">Two options. Choose one:</p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Traditional: Savory Asian style pork, sauteed cabbage & steamed
          jasmine rice topped with peanuts & pickled onions.
        </p>
        <p className="text-lg text-lime-800 font-bold">or</p>
        <p className="text-lg text-lime-800 font-bold">
          Plant-Based: Savory Asian style tofu, sauteed cabbage & steamed
          jasmine rice topped with peanuts & pickled onions.
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Thaw. Bake covered at 350 degrees until warm about 30 minutes. If
          desired, top with some soy sauce or any spicy Asian sauce.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          <b>Traditional:</b>
          Pork, onions, garlic, ginger root, gochujang paste, soy sauce, maple
          syrup, sesame oil, olive oil, green onions, cabbage, rice, chili
          flakes, sriracha, salt, pepper, coriander, peanuts.
        </p>
        <p>
          <b>Plant-based:</b>
          Pork, onions, garlic, ginger root, gochujang paste, soy sauce, maple
          syrup, sesame oil, olive oil, green onions, cabbage, rice, chili
          flakes, sriracha, salt, pepper, coriander, peanuts.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Samosa Pie',
    media: {
      kind: 'image',
      src: '/samosa.jpg',
      alt: 'Samosa',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Savory and complex Samosa Pie filled with nutritious vegetables or
          meat and vegetables, aromatic seeds, spices, and topped with a
          delicious, homemade crust.
        </p>
        <p className="text-lg mt-4 font-bold">Two options. Choose one:</p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Vegetarian/Vegan - made with vegan pie crust &amp; vegetables.
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          With Chicken - made with a flaky, buttery pie crust &amp; vegetables.
        </p>
        <p className="mt-4">
          <b>Directions:</b> Thaw. Bake uncovered at 400 degrees for about 25
          minutes or until warm. Let rest for a few min. before eating.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Cauliflower, potatoes, water, chicken (for the meat option), onions,
          zucchini, peas, carrots, tomatoes, coconut milk, vegan butter, flour,
          extra virgin olive oil, tomato paste, ginger, garlic, garam marsala,
          cumin, fennel, mustard seeds, turmeric, curry powder, chili powder,
          salt, pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Carrot Ginger Soup',
    media: {
      kind: 'image',
      src: '/carrotginger.png',
      alt: 'Carrot Ginger Soup',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Comforting homemade soup brimming with flavor and packed with
          nutrition. Serve warm plain, or if desired, top with pumpkin seeds,
          fresh herbs, and/or sour cream.
        </p>
        <p className="mt-4">
          <b>Directions:</b> Thaw. Microwave until warm. Or heat in 350 degree
          oven covered for about 15 minutes. You can microwave from frozen- just
          takes longer.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Vegetable broth (onions, carrots, celery, garlic, tomatoes), carrots,
          coconut milk, onions, garlic, olive oil, ginger, apple cider vinegar,
          turmeric, salt, pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Kable’s Yeasty Dinner Rolls ($25 for a dozen)',
    media: {
      kind: 'image',
      src: '/dinnerroll.png',
      alt: 'Dinner Rolls',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Yeasty, pillowy goodness just like grandma used to make! What’s
          better- the smell or taste? Definitely taste!
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Hand Made in Kable’s Kitchen
        </p>
        <p className="mt-4">
          <b>Directions:</b> Thaw overnight in the refrigerator. Brush a little
          butter on top. Bake covered in foil at 350 degrees F for 10-15
          minutes. Serve!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>Flour, milk, butter, sugar, yeast, salt.</p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Salmon Cakes & Herbed Spinach Bake',
    media: {
      kind: 'carousel',
      images: [
        '/salmoncakes.png',
        '/spinachbake.png',
        '/roastedsweetpotatoes.png',
      ],
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Jumbo, heart healthy, flavorful salmon cake paired with delicious,
          spinach and rice herbed bake.
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Comes with Kable’s homemade lemon dill sauce. Dinner you can feel good
          about eating every crumb.
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          *Add a generous side of wholesome, roasted sweet potatoes if you like!
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store in freezer. Thaw, heat, and enjoy or heat
          from frozen.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Salmon, spinach, rice, eggs, onions, yogurt, mustard, scallions,
          garlic, sharp cheese, cucumber, butter, dill, lemon, rosemary, salt,
          pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Mediterranean Apricot Chicken with Orzo',
    media: {
      kind: 'carousel',
      images: ['/apricotchicken.png', '/orzo.png'],
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Plump, juicy chicken marinated in Kable’s special mix, then baked with
          apricots, orange, and unusual spices. The combination is comforting,
          filling, and delicious. The side of orzo is a perfect accompaniment
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Heart healthy, Mediterranean Goodness!
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store in freezer. Thaw. Bake uncovered at 375
          degrees for about 30 minutes or until warm.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Chicken, onions, extra virgin olive oil, apricots, orange, cinnamon,
          mint, turmeric, cumin, raisins, tomato paste, salt, pepper.
        </p>
      </>
    ),
  },
  {
    title: 'Kable’s Fresh Bacon Cheddar Scones ($4 each)',
    media: {
      kind: 'image',
      src: '/baconcheddarscone.png',
      alt: 'Bacon Cheddar Scones',
    },
    description: (
      <>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Hand Made in Kable’s Kitchen
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          What’s not to love? Savory, flavorful bacon cheesy scones. Perfect for
          breakfast, a snack or lunch.
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store frozen. Do no thaw. Brush with milk or cream.
          Bake at 400 degrees F for 20 minutes.
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Flour, bacon, cheddar cheese, scallion greens, cream, butter, sugar,
          baking powder, salt.
        </p>
      </>
    ),
  },
  {
    title: 'Kable’s Lemon Blueberry Scones ($4 each)',
    media: {
      kind: 'image',
      src: '/lemonblueberryscone.png',
      alt: 'Lemon Blueberry Scones',
    },
    description: (
      <>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Hand Made in Kable’s Kitchen
        </p>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Lemony, blueberry goodness. Perfect with tea or coffee. Hand made
          using only quality ingredients!
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store frozen. Do no thaw. Place on a lined baking
          sheet (lined with parchment paper or sprayed with cooking spray).
          Brush with milk or cream. Bake in a preheated 400 degrees F oven for
          20 minutes. Drizzle the glaze over the top. Enjoy every bite!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Flour, sugar, butter, cream, egg, lemon, blueberries, vanilla, baking
          powder, salt.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Devil’s Food Cake',
    media: {
      kind: 'image',
      src: '/cake.png',
      alt: 'Devil’s Food Cake',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Moist devil’s food cake topped with a smooth, chocolatey icing! Which
          to complement- milk or ice cream?
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store in freezer. Thaw and eat!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Sugar, flour, cocoa, baking powder, baking soda, salt, eggs, milk,
          vegetable oil, vanilla, butter, powdered sugar.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Traditional Lemon Ricotta Cake',
    media: {
      kind: 'image',
      src: '/lemonricotta.png',
      alt: 'Lemon Ricotta Cake',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Traditional, lemon ricotta cake is full of flavor. Every bite of this
          old timey, traditional dessert will transport you to the &quot;old
          country&quot; of Italy!
        </p>
        <p className="mt-4">
          <b>Directions:</b>
          Store in freezer. Thaw and eat!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          Ricotta, lemon, flour, eggs, butter, sugar, natural flavors and
          spices.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Carrot Cake',
    media: {
      kind: 'image',
      src: '/carrotcake.png',
      alt: 'Carrot Cake',
    },
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Enjoy a family favorite any season of the year. Moist carrot cake
          lovingly baked with just the right amount of cinnamon and spices and
          topped with plenty of homemade cream cheese frosting.
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store in freezer. Thaw and eat!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p>
          Sugar, flour, carrots, eggs, milk, vegetable oil, vanilla, butter,
          cream cheese, cinnamon, nutmet, salt.
        </p>
      </>
    ),
  },
  {
    title: 'Signora Rizzo’s Devil and Lemon Cake',
    media: {
      kind: 'image',
      src: '/devil_lemon.jpg',
      alt: 'Devil and Lemon Cake',
    },
    cornerStyle: 'flat-media',
    description: (
      <>
        <p className="text-lg text-lime-800 mt-4 font-bold">
          Moist, American, devil&apos;s food cake meets Italian, lemon
          buttercream frosting. An unusual combination that really works!
        </p>
        <p className="mt-4">
          <b>Directions:</b> Store in freezer. Thaw and eat!
        </p>
        <p className="text-lg text-red-600 mt-4 font-bold">
          Only quality ingredients!!!!
        </p>
        <p className="mt-2">
          Sugar, flour, butter, milk, eggs, cocoa, lemon, vegetable oil,
          vanilla, baking soda, baking powder, salt.
        </p>
      </>
    ),
  },
];
