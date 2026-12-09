// ==UserScript==
// @name         Skribbl Hint Helper
// @namespace    local.skribbl-hint-helper
// @version      1.2
// @description  Shows the words that fit the current skribbl.io hint and updates by itself as letters are revealed.
// @match        https://skribbl.io/*
// @match        https://*.skribbl.io/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

// What this script does: it reads the skribbl.io page (the hint and the chat)
// and shows a small panel. Clicking a word types it into the game chat and sends it,
// just like you typed it yourself. It makes no other network requests.

(function () {
  "use strict";

  const BASE = `3d glasses,aardvark,abacus,abandoned,abba,above,abraham lincoln,abs,abstract,abstract art,abyss,ac/dc,accident,accordion,accountant,ace,acid,acne,acorn,acrobat,action,actor,actress,adam's apple,addiction,addition,adidas,adorable,adult,advent calendar,advertisement,aerobics,afk,africa,afro,afterlife,afternoon,age,agreement,agriculture,air,air conditioner,air guitar,air horn,air mattress,airbag,aircraft,aircraft carrier,airhorn,airplane,airpods,airport,airport terminal,airship,aladdin,alarm,alarm bell,alarm clock,alaska,albatross,alchemist,alcohol,algae,algeria,alien,alien ship,allergy,alley,alley cat,alligator,almond,alone,alpaca,alphabet,aluminum,amazon,amber,ambulance,ambulance driver,ambulance siren,america,ammo,amoeba,among us,amp,amsterdam,amusement park,anaconda,anatomy,ancestor,anchor,anchovy,ancient,android,angel,angelina jolie,anglerfish,angry,angry birds,animation,anime,ankle,ankle monitor,announcement,ant,ant farm,ant hill,antarctica,anteater,antelope,antenna,anthill,antivirus,antler,antlers,anubis,anvil,apartment,ape,apocalypse,app,appendix,applause,apple,apple core,apple pie,apple seed,apple tree,apricot,apron,apron string,aquaman,aquarium,aquarium fish,aqueduct,arcade,arcade machine,arch,archaeologist,archer,archery,architect,arctic,argentina,aristocrat,arm,arm cast,arm wrestling,armadillo,armchair,armor,armpit,army,arrow,arrow sign,arrow target,arrowhead,art,art gallery,artery,arthritis,artichoke,artifact,artist,ash,ashtray,asia,asleep,asparagus,assassin,assault,assembly line,asterisk,asterix,asteroid,asteroid belt,astronaut,astronaut helmet,astronomy,asymmetry,athena,athens,athlete,atlantic,atlantis,atlas,atmosphere,atom,attic,attic window,atv,auction,audi,audience,aunt,australia,austria,author,autograph,autumn,avalanche,average,avocado,avocado toast,award,axe,axe throw,baboon,baby,baby bottle,baby chick,baby crib,baby elephant,baby shower,baby tooth,bachelor,back,back pain,back scratcher,back seat,backbone,backflip,background,backpack,backpack strap,backstage,bacon,bacteria,bad,bad breath,bad dream,badger,badminton,bag,bag of chips,bagel,bagel shop,bagpipes,baguette,bahamas,bait,bake,bake sale,baked beans,baker,bakery,baking powder,baking sheet,baking soda,baklava,balance,balcony,bald,bald eagle,bale of hay,ball,ball pit,ballerina,ballet,ballet shoes,balloon,balloon animal,ballot,ballroom,bambi,bamboo,bamboo forest,bamboo stick,banana,banana peel,banana split,band,band aid box,bandage,band-aid,bandana,bandit,bandstand,bangkok,bangladesh,banjo,bank,bank robber,bank vault,banker,bankrupt,banner,banshee,bar,barack obama,barbarian,barbecue,barbed wire,barbell,barber,barcelona,barcode,bark,bark loudly,barn,barn door,barn owl,barracuda,barrel,barricade,barrier,bart simpson,bartender,base,baseball,baseball bat,baseball cap,baseball card,baseball diamond,baseball glove,basement,basil,basilisk,basket,basket ball court,basketball,basketball hoop,bass,bass guitar,basset hound,bassoon,bat,bat cave,bath,bath bomb,bath mat,bath toy,bathe,bathing suit,bathrobe,bathroom,bathtub,batman,battery,battery low,battery pack,batting helmet,battle,battleship,bay,bayonet,bazooka,beach,beach ball,beach chair,beach hut,beach towel,beach umbrella,beach volleyball,beacon,bead,beagle,beak,beaker,bean,bean bag,bean bag chair,beanbag,beanie,beans,beanstalk,bear,bear hug,bear trap,beard,beard trimmer,beatbox,beauty,beaver,bed,bed bug,bed bug bite,bed head,bed sheet,bedbug,bedroom,bedside table,bedtime,bee,bee sting,beef,beef jerky,beehive,beehive hair,beekeeper,beer,beer mug,beet,beethoven,beetle,beetroot,beggar,beijing,belgium,bell,bell pepper,bellow,bellows,belly,belly button,belly dance,belly flop,below,belt,bench,bench press,bench warmer,bend,beret,berlin,berlin wall,betray,bible,bicep,biceps,bicycle,bicycle bell,bicycle helmet,bidet,big bang,big ben,big rig,big toe,big wheel,bigfoot,biker,bikini,bill,bill gates,billboard,billiards,bingo,binoculars,biology,birch,bird,bird bath,bird cage,bird feeder,bird house,bird nest,birdcage,birdhouse,birth,birthday,birthday cake,birthday candle,birthday card,birthday hat,birthday party,biscuit,bison,bitcoin,bite,black,black and white,black belt,black cat,black friday,black hole,black pepper,black widow,blackberry,blackbird,blackboard,blacksmith,blank page,blanket,blaze,blazer,bleach,blender,blimp,blind,blind date,blindfold,blinds,bling,blink,blizzard,block,blood,blood bank,blood cell,blood moon,blossom,blouse,blow,blow dryer,blow up,blowfish,blowtorch,blt,blue,blue cheese,blue jay,blue whale,blueberry,bluebird,blueprint,bluetooth,blush,bmw,bmx,boar,board,board game,boardwalk,boat,boat race,bob ross,bobcat,bobsled,body,body builder,bodyguard,boil,boiled egg,boiling water,bok choy,bolivia,bomb,bomberman,bone,bone dry,bone marrow,bonfire,bongo,bonnet,bonsai,booger,book,book club,book worm,bookend,booklet,bookmark,bookshelf,boomerang,boot,boot camp,boots,border,border collie,bored,boss,boston,bot,bottle,bottle cap,bottle cap collection,bottle flip,bottle opener,bottle rocket,bottled water,bottom,boulder,boulder rock,bounce,bouncer,bouquet,bow,bow and arrow,bow down,bow legged,bow tie,bowl,bowl cut,bowler hat,bowling,bowling alley,bowling ball,bowling pin,bowling shoes,bowser,bowtie pasta,box,box office,boxcar,boxer,boxers,boxing,boxing gloves,boy,boyfriend,bra,bracelet,braces,brachiosaurus,brad pitt,braid,braille,brain,brain freeze,brain storm,brainstorm,brainwash,brake,bran,branch,brand,branding iron,brave,brawl,brazil,bread,bread basket,bread crumb,bread knife,break,breakdance,breakfast,breath,breathe,breeze,bribe,brick,brick house,brick wall,bricklayer,bride,bride and groom,bridge,brie,briefcase,briefs,britain,broadcast,broadway,broccoli,broken,broken heart,bronze,brooch,broom,broomstick,brown,brown bear,brownie,bruce lee,bruise,brunette,brush,brush teeth,brussels sprout,bubble,bubble bath,bubble gum,bubble machine,bubble tea,bubble wrap,bubbly,bucket,bucket hat,bucket list,buckle,bud,buddha,budget,buenos aires,buff,buffalo,buffalo wings,buffer,buffet,bug,bug spray,bugs bunny,build,builder,building,bulgaria,bulge,bull,bull dozer,bull ring,bulldog,bulldozer,bullet,bulletin board,bulletproof,bullhorn,bullseye,bully,bumblebee,bump,bumper,bumper car,bun,bungee jumping,bunk bed,bunker,bunny,bunny ears,bunny hop,bunny slippers,bunsen burner,buoy,burger,burger king,burglar,burn,burnt toast,burp,burrito,burrito bowl,bus,bus driver,bus driver hat,bus ride,bus stop,bus terminal,bush,business card,butcher,butler,butt cheeks,butter,butter fly,butter knife,butterfly,butterfly kiss,butterfly net,buttermilk,button,buy,buzzard,cab driver,cabbage,cabin,cabinet,cable,cable car,cactus,cactus flower,cafe,cage,cage fighter,cairo,cake,cake pop,cake stand,calamari,calculator,calculator watch,calendar,calf,calf muscle,california,call,cambodia,camel,camel hump,camel ride,camera,camera flash,cameraman,camouflage,camp,camp counselor,camper,campfire,campfire smoke,campfire story,camping,campsite,can,can of worms,can opener,canada,canal,canary,cancer,candle,candle wax,candlelight,candlestick,candy,candy apple,candy bar,candy cane,candy corn,candy jar,candy store,canister,canned food,cannon,cannonball,canoe,canoeing,canteen,canvas,canyon,canyon wall,cap,cape,cape cod,capitalism,cappuccino,capricorn,capsule,captain,captain america,captain hook,capture,capybara,car,car crash,car dealership,car door,car horn,car keys,car seat,car wash,caramel,caravan,carbon,card,card game,card trick,cardboard,cardboard box,cardigan,cardinal,cargo,cargo ship,caribou,carnival,carnivore,carousel,carp,carpenter,carpet,carpet roll,carriage,carrot,carrot cake,carry,cart,cartoon,cartwheel,case,cash,cash register,cashew,cashier,casino,casserole,cassette,cassette tape,cast,castanets,castle,castle gate,casual,cat,cat food,cat litter,cat nap,cat scratch,cat toy,cat woman,catalog,catan,catapult,catch,caterpillar,catfish,cathedral,catwalk,cauldron,cauliflower,cave,cave man,cave painting,caveman,cavern,caviar,cd,ceiling,ceiling fan,celebrate,celebrity,celery,cell,cell phone,cell tower,cello,cellphone,cement,cement mixer,cemetery,cent,centaur,center,centipede,cerberus,cereal,cereal bowl,cereal box,ceremony,chain,chain link,chain mail,chain saw,chainsaw,chair,chair lift,chalk,chalk drawing,chalk outline,chalkboard,chameleon,champagne,champion,chandelier,chaos,chapel,chapstick,charger,chariot,charity,charlie brown,charlie chaplin,cheat,check,checkerboard,checkers,cheddar,cheek,cheeks,cheer,cheerleader,cheerleading,cheers,cheese,cheese grater,cheese plate,cheese stick,cheeseburger,cheesecake,cheetah,cheetos,chef,chef hat,chef knife,chemical,chemist,chemistry,cherry,cherry blossom,cherry on top,cherry pie,cherry tree,chess,chess board,chess clock,chess piece,chest,chest hair,chest of drawers,chestnut,chestplate,chevrolet,chew,chewbacca,chewing gum,chicago,chick pea,chicken,chicken coop,chicken leg,chicken nugget,chicken soup,chicken wing,chickpea,chihuahua,child,chile,chili,chili pepper,chime,chimera,chimney,chimney sweep,chimpanzee,chin,chin up,china,chinatown,chinchilla,chip,chipmunk,chips,chisel,chives,chlorine,chocolate,chocolate bar,chocolate chip cookie,chocolate fountain,chocolate milk,chop suey,chopsticks,chorus,chowder,christmas,christmas island,christmas lights,christmas stocking,christmas tree,chrome,chuck norris,chug,church,churro,cicada,cigar,cigarette,cinderella,cinema,cinema ticket,cinnamon,cinnamon roll,circle,circuit,circus,city,city lights,civil war,clam,clam chowder,clamp,clap,clarinet,classroom,claw,clay,clay pot,clean,clerk,click,clickbait,cliff,cliff diving,cliff edge,cliffhanger,climb,climber,climbing,climbing wall,clinic,clip,clipboard,cloak,clock,clock hands,clock tower,clogs,close,closed,closet,closet monster,cloth,clothes,clothes hanger,clothes iron,clothes pin,clothesline,clothespin,cloud,cloud computing,cloud nine,cloud shape,cloudy,clover,clown,clownfish,club,clumsy,coach,coal,coast,coast guard,coaster,coat,coat hanger,coat of arms,coat rack,cobb salad,cobra,cobweb,coca cola,cockatoo,cockroach,cocktail,cocoa,coconut,coconut milk,cocoon,cod,code,coder,coffee,coffee bean,coffee cup,coffee maker,coffee shop,coffee table,coffin,cog,coin,coin purse,coin toss,cola,colander,cold,cold drink,cold feet,coleslaw,collapse,collar,collarbone,college,cologne,colombia,color-blind,colosseum,comb,comb hair,combine harvester,comedian,comedy,comet,comet tail,comfortable,comic book,comic strip,commander,commercial,communism,community,company,compass,complete,composer,compost,computer,concealer,concert,concrete,condiment,condor,conductor,cone,confetti,conflict,confused,connect four,console,conspiracy,constellation,construction,construction site,construction worker,continent,contrabass,contrast,control tower,controller,converge,conversation,convertible,conveyor belt,cook,cookie,cookie cutter,cookie dough,cookie jar,cookie monster,cooking,cookout,copper,copy,copycat,coral,coral reef,cord,corgi,cork,corkscrew,corn,corn dog,corn field,corn flakes box,corn maze,corn on the cob,corner,cornfield,cornflakes,cornucopia,coronavirus,corpse,corrida,corset,costa rica,costume,cot,cottage,cotton,cotton candy,cotton candy machine,cotton swab,couch,couch potato,cougar,cough,countdown,country,countryside,couple,court,courthouse,courtyard,cousin,cover,cow,cow bell,cow boy,cowbell,cowboy,cowboy boots,cowboy hat,coyote,cpu,crab,crab cake,crab walk,crack,cracker,cradle,cranberry,crane,crane truck,crash bandicoot,crash landing,crate,crater,crawl,crawl space,crayfish,crayon,crayon box,crayon drawing,crazy,cream,cream cheese,cream puff,cream soda,credit,credit card,creek,creep,creeper,creme brulee,crepe,crescent,crescent moon,crib,cricket,cricket bat,crime,criminal,cringe,croatia,crocodile,croissant,crop circle,croquet,cross,crossbow,crosswalk,crossword,crouton,crow,crowbar,crowd,crowd surfing,crown,crown jewels,crucible,cruise,cruise ship,crumb,crunch,crust,crutches,cry,crystal,crystal ball,crystal cave,cuba,cube,cuckoo,cuckoo bird,cuckoo clock,cucumber,cucumber sandwich,cuff,cufflinks,cup,cup cake,cup of tea,cupboard,cupcake,cupcake liner,cupid,cupid arrow,cure,curious,curling,curly hair,currency,curry,cursor,curtain,cushion,custard,customer,cut,cute,cutlass,cutting board,cuttlefish,cyborg,cycling,cyclist,cyclops,cylinder,cymbal,czech republic,dab,dachshund,daffy duck,dagger,dairy,daisy,dalmatian,dam,dam wall,damage,dance,dance floor,dancer,dandelion,dandruff,danish,dark,dark room,dark side,dart,dartboard,darth vader,darts,darwin,dashboard,data,date,daughter,dawn,day,daydream,dead,dead end,dead sea,deadline,deadpool,deaf,death,death star,debit card,deck of cards,deep,deep fryer,deep sea,deer,defender,defense,defibrillator,degree,delicious,delivery,delivery truck,democrat,demolition derby,demon,demonstration,den,denim,denmark,dent,dentist,dentist office,deodorant,depressed,derp,desert,desert island,desk,desk chair,desk lamp,desktop,desperate,dessert,detective,detention,detergent,detonate,devil,dew,dexter,diagonal,diagram,diamond,diamond ring,diaper,diary,dice,dictionary,didgeridoo,die,diet,dig,dill,dimple,diner,dingo,dining room,dinner,dinosaur,dip,diploma,direction,dirt,dirt bike,dirty,disabled,disagree,disaster,disco,disco ball,discord,disease,disgusting,dish,dish soap,dishes,dishrag,dishwasher,disk,dispenser,display,distance,diva,dive,diver,diverge,diving,diving board,division,divorce,dizzy,dj,dna,dock,doctor,dodgeball,dodo,dog,dog bone,dog bowl,dog collar,dog food,dog house,dog leash,dog park,dog tag,dog walker,doge,dogfish,doghouse,doll,doll house,dollar,dollhouse,dolphin,dome,domino,dominoes,donald duck,donald trump,donkey,donkey kong,donkey ride,donut,donut shop,doodle,door,door frame,door hinge,doorbell,doorknob,doormat,dora,doritos,dory,dots,double,double bass,double decker bus,double rainbow,dough,dove,down,download,downstairs,dr. seuss,dr. watson,dracula,drag,dragon,dragon egg,dragon fruit,dragonfly,drain,drama,draw,drawbridge,drawer,dream,dream catcher,dream house,dreamcatcher,dress,dress shoes,dresser,dressing,drift,drill,drink,drink straw,drinking fountain,drip,drive,drive thru,driver,drivers license,driveway,drizzle,drone,drool,drop,droplet,drought,drown,drug,drum,drum kit,drum roll,drum solo,drumstick,drunk,dry,dryer,dubai,dublin,duck,duck pond,duck tape,duckling,duct tape,duel,dumb,dumbbell,dumbo,dump,dump truck,dumpling,dumpster,dune,dunes,dungarees,dungeon,dusk,dust bunny,dust storm,duster,dustpan,duvet,dvd,dwarf,dye,dynamite,eagle,ear,ear plug,ear wax,earbuds,earmuffs,earring,earth,earth day,earthquake,earthworm,earwax,easel,east,easter,easter bunny,easter egg,easter island,eat,echidna,echo,eclair,eclipse,eclipse glasses,ecuador,ed sheeran,edge,eel,egg,egg carton,egg hunt,egg roll,egg shell,egg timer,egg yolk,eggplant,egret,egypt,eiffel tower,einstein,elbow,elder,election,electric car,electric eel,electric fan,electric guitar,electrician,electricity,element,elephant,elephant ear,elephant trunk,elevator,elf,elf hat,elk,ellipse,elliptical,elmo,elon musk,elsa,email,embarrassed,embers,emerald,emergency,eminem,emoji,employer,empty,empty box,empty nest,emu,encyclopedia,end,energy,energy drink,engine,engineer,england,english channel,envelope,environment,equation,equator,eraser,eraser shavings,error,escalator,escape,espresso,ethernet,ethiopia,europe,evaporate,evening,evil laugh,evolution,exam,excalibur,excavator,excited,executioner,exercise,exhaust,exhaust pipe,exhausted,exit,exit ramp,experiment,explode,explorer,explosion,extension cord,extinct,extinction,extravert,eye,eye drops,eye patch,eyeball,eyebrow,eyelash,eyelid,eyeliner,eyepatch,eyeshadow,fabric,fabulous,facade,face,face mask,face paint,face wash,facebook,factory,failure,fairy,fairy godmother,fairy lights,fairy tale,fairy wings,fake,fake teeth,falafel,falcon,fall,falling star,fallout,fame,family,family guy,family tree,fan,fan blade,fang,fanny pack,fanta,farm,farm house,farmer,fart,fashion,fashion designer,fast,fast food,fast forward,fat,fat cat,father,faucet,fax machine,feather,feather duster,feather pillow,fedora,feed,fence,fence post,fencing,fern,ferrari,ferret,ferret cage,ferris wheel,ferris wheel seat,ferry,fertilizer,festival,fettuccine,fever,fidget spinner,field,field trip,fifa,fig,fight,fighter jet,figure skating,figurine,file,file cabinet,film,film camera,filmmaker,filter,finch,finger,finger paint,fingernail,fingerprint,fingertip,finish line,finland,finn,finn and jake,fire,fire alarm,fire ant,fire breathing,fire drill,fire escape,fire extinguisher,fire hose,fire hydrant,fire pit,fire station,fire truck,fire wood,fireball,firecracker,firefighter,firefly,firefox,firehouse,fireplace,fireproof,fireside,firework,fireworks,fireworks show,first aid,fish,fish and chips,fish bowl,fish hook,fish market,fish stick,fish tank,fisherman,fishing,fishing hook,fishing net,fishing rod,fist,fist bump,fist fight,fitness trainer,fizz,flag,flag day,flag pole,flagpole,flamethrower,flamingo,flapjack,flare,flash,flashback,flashlight,flashlight battery,flask,flat,flea,flex,flicker,flight,flight attendant,flip flops,float,flock,flood,floodlight,floor,floor lamp,flop,floppy disk,florida,florist,floss,flounder,flour,flow,flower,flower bed,flower crown,flower girl,flower pot,flower shop,flower vase,flu,fluid,flush,flute,flute case,fly,fly a kite,fly swatter,flying car,flying carpet,flying fish,flying pig,flying squirrel,foal,foam,foam finger,fog,foil,fold,folder,follow,food,food fight,food truck,foot,foot ball,foot print,football,football helmet,footrest,force,force field,forearm,forehead,forest,forest fire,fork,fork and knife,fork lift,forklift,formal,fort,fortnite,fortress,fortune,fortune cookie,fortune teller,fortune wheel,fossil,fossil bone,fossil fuel,foundation,fountain,four leaf clover,fox,fox hole,frame,france,frankenstein,freckle,freckles,fred flintstone,free fall,freeze,freezer,french bread,french fries,french horn,french kiss,french toast,fresh,fresh air,fridge,fried chicken,fried egg,friend,friendship,friendship bracelet,fries,frisbee,frog,frog leap,frog legs,frog prince,frogger,front,frost,frostbite,frosting,frown,frozen,frozen yogurt,fruit,fruit basket,fruit bowl,fruit fly,fruit salad,fry,frying pan,fudge,fuel,full,full house,full moon,funeral,fungus,funnel,funny,fur,fur coat,furious,furnace,furniture,furry,future,gag,galaxy,gallery,gallows,game,game boy,game console,game night,game show,gamepad,gamer,gamer girl,gandalf,gandhi,gang,gangrene,gangster,gap,garage,garage sale,garbage,garbage bag,garbage truck,garden,garden gnome,garden hose,gardener,garfield,gargoyle,garlic,garlic bread,garlic powder,gas,gas mask,gas pump,gas station,gasoline,gasp,gate,gate keeper,gazelle,gear,gecko,gelatin,gem,gender,generator,genie,genius,gentle,gentleman,geography,george washington,gerbil,germ,germany,geyser,ghana,ghost,ghost town,ghoul,giant,giant panda,gibbon,gift,gift bag,gift box,gift card,gift wrap,giggle,ginger,gingerbread,gingerbread house,gingerbread man,giraffe,girl,girlfriend,give,give up,glacier,gladiator,glass,glass of milk,glasses,glider,glitter,global warming,globe,globe stand,gloss,glove,gloves,glow,glow stick,glowstick,glue,glue gun,glue stick,gnat,gnocchi,gnome,go kart,goal,goal post,goalie,goalkeeper,goat,goatee,goblin,god,goddess,godfather,godzilla,goggles,gold,gold bar,gold chain,gold coin,gold fish bowl,gold ingot,gold medal,gold rush,golden egg,golden gate bridge,golden retriever,goldfinch,goldfish,goldilocks,golem,golf,golf ball,golf buggy,golf cart,golf club,golf course,gondola,gong,good,goofy,google,goose,goose bumps,gopher,gorilla,gossip,goulash,gourd,gown,grade,graduation,graduation cap,graffiti,grain,gramophone,grand canyon,grand piano,grand prize,grandfather,grandma,grandmother,grandpa,granola,grape,grape juice,grape vine,grapefruit,grapes,graph,graphics card,graphite,grass,grasshopper,grater,grave,gravedigger,gravel,gravestone,graveyard,gravity,gravy,grease,great barrier reef,great lakes,great wall,great wall of china,great white shark,greece,greed,green,green bean,green beans,green lantern,green light,green thumb,greenhouse,greenland,greeting card,grenade,grey,greyhound,grid,griffin,grill,grilled cheese,grim reaper,grin,grinch,grits,grizzly bear,groan,grocery,grocery store,groom,groundhog,group,group hug,grow up,growl,gru,grumpy,gta,guacamole,guard,guard dog,guatemala,guest,guillotine,guinea pig,guiro,guitar,guitar case,guitar hero,guitar pick,gulf of mexico,gull,gum,gum ball,gumball,gumball machine,gumdrop,gummy,gummy bear,gummy worm,gums,gun,gunpowder,gutter,gym,gymnastics,habanero,hacker,hacksaw,haddock,hades,hail,hailstorm,hair,hair band,hair bun,hair clip,hair cut,hair dryer,hair gel,hair roller,hair salon,hair tie,hairband,hairbrush,haircut,hairdresser,hairnet,hairspray,hairy,haiti,half,half moon,halloween,hallway,halo,ham,ham sandwich,hamburger,hammer,hammer and nail,hammer throw,hammerhead shark,hammock,hamster,hand,hand bag,hand mirror,hand puppet,hand sanitizer,hand saw,handbag,handball,handcuffs,handicap,handkerchief,handle,handlebar,handshake,handstand,hang gliding,hanger,hangman,hanukkah,happy,happy hour,happy meal,harbor,hard,hard boiled egg,hard drive,hard hat,hare,harmonica,harness,harp,harpoon,harpsichord,harry potter,harvest,harvester,hash brown,hash browns,hashtag,hat,hat box,hat trick,hatch,hatchet,haunted,haunted castle,haunted house,hawaii,hawk,hay,hay bale,hay ride,haystack,hazard,hazelnut,head,head lamp,head start,headache,headband,headboard,headbutt,heading,headlight,headline,headphones,headphones jack,health,healthy,hearse,heart,heart attack,heart shape,heartbeat,hearth,heat,heater,heatwave,heaven,hedge,hedgehog,heel,heels,height,heist,helicopter,helium,hell,hello kitty,helmet,hen,hen house,herb,herbivore,hercules,herd,hermes,hermit,hermit crab,hero,heron,herring,hexagon,hibernate,hiccup,hidden treasure,hide,hide and seek,hieroglyph,high,high five,high heels,high jump,high school,high score,high tide,highchair,highlighter,highway,hijab,hiking,hiking boots,hiking trail,hilarious,hill,hip,hip hop,hippie,hippo,hipster,hit,hitchhiker,hive,hobbit,hockey,hockey mask,hockey puck,hockey rink,hockey stick,hoe,hold,hole,hole in one,holiday,holly,hollywood,hologram,home alone,home run,homeless,homer simpson,homework,honda,honduras,honey,honey bee,honey mustard,honey pot,honeycomb,honeymoon,hong kong,hood,hoodie,hoof,hook,hook hand,hop,hopscotch,horizon,horn,hornet,horoscope,horse,horse race,horse riding,horse shoe,horseshoe,horseshoe crab,horsewhip,hose,hospital,hostage,hot,hot air,hot air balloon,hot chocolate,hot dog,hot dog stand,hot pepper,hot sauce,hot spring,hot tub,hot water bottle,hotel,hour,hourglass,house,house party,houseplant,hovercraft,howl,hubcap,hug,hula hoop,hulk,hummingbird,hummus,hungary,hunger,hungry,hunt,hunter,hurdle,hurricane,hurt,husband,husky,hut,hydra,hyena,hypnotize,ibis,ice,ice age,ice bath,ice castle,ice cream,ice cream cone,ice cream shop,ice cream truck,ice cream van,ice cube,ice cube tray,ice fishing,ice hockey,ice pick,ice pop,ice rink,ice sculpture,ice skates,ice skating,ice tray,iceberg,iced tea,iceland,icicle,idea,idiot,igloo,igloo house,ignite,iguana,ikea,illuminati,imagination,imp,impact,impala,impale,impostor,incense,incognito,india,indonesia,industry,infinite,injection,injury,ink,ink blot,insane,insect,inside,inside out,insomnia,instagram,insulation,intel,intern,internet,intersection,interview,intestine,introvert,invasion,invention,inventor,invincible,invisible,invitation,ipad,iran,iraq,ireland,iron,iron giant,iron ingot,iron man,iron man suit,ironing board,isaac newton,island,israel,istanbul,italy,itch,ivy,jack in the box,jackal,jacket,jackhammer,jackie chan,jack-o-lantern,jackrabbit,jacuzzi,jaguar,jail,jail cell,jalapeno,jam,jamaica,james bond,janitor,japan,jar,javelin,jaw,jaws,jay,jayz,jazz,jealous,jeans,jedi,jeep,jeff bezos,jello,jelly,jelly fish sting,jellybean,jellyfish,jenga,jerry mouse,jersey,jester,jesus christ,jet,jet lag,jet pack,jet ski,jewel,jewelry box,jigsaw,jimmy neutron,jingle bells,job,jockey,joe biden,jogging,john cena,johnny bravo,joke,joker,jolly roger,jordan,journalist,journey,joy,joystick,judge,judo,jug,juggle,juggler,juice,juice box,juicer,jukebox,jump,jump rope,jumpsuit,jungle,jungle gym,junk food,jupiter,jury,justin bieber,kale,kaleidoscope,kangaroo,karaoke,karate,katana,katy perry,kayak,kayak paddle,kazoo,kebab,keg,kendama,kenya,kermit,ketchup,ketchup bottle,kettle,key,key card,key chain,key hole,key lime pie,keyboard,keyboard key,keyhole,keypad,keytar,kfc,kick,kick off,kickboxing,kickstand,kid,kidney,kill,killer whale,kiln,kilt,kim jong-un,kimono,kindergarten,king,king cobra,king kong,kingdom,kingfisher,kirby,kiss,kitchen,kitchen knife,kitchen sink,kite,kite flying,kite string,kite surfing,kitten,kiwi,kiwi bird,knapsack,knee,knee pads,kneel,knife,knight,knit,knock,knot,knuckle,knuckles,koala,koi,kombucha,komodo dragon,kool-aid,korea,koto,kraken,kung fu,lab coat,lab coat pocket,lab rat,label,laboratory,labrador,lacrosse,ladder,ladle,lady,lady bug,lady gaga,ladybird,ladybug,lagoon,lake,lamb,lamp,lamp post,lampshade,lan,landfill,landlord,landscape,landslide,lane,language,lantern,laos,lap,lap dog,lap top,laptop,larva,las vegas,lasagna,laser,laser pointer,lasso,last place,laugh,laundromat,laundry,laundry basket,lava,lava lamp,lava rock,lavender,lawn,lawn chair,lawn mower,lawyer,lazy,lead,leader,leaf,leaf blower,leaf pile,leak,leaning tower of pisa,leap year,leash,leather,leave,lebanon,lebron james,leech,leek,left,left hand,leg,leggings,lego,legs,lemming,lemon,lemon meringue,lemon slice,lemon tree,lemonade,lemonade stand,lemur,lens,lentil,leonardo da vinci,leonardo dicaprio,leopard,leotard,leprechaun,lesson,letter,lettuce,level,levitate,liar,librarian,library,license,license plate,lick,licorice,lid,lie detector,life buoy,life guard tower,life jacket,life preserver,lifeboat,lifeguard,lifeline,lift,light,light bulb,light house keeper,light saber duel,light switch,light year,lightbulb,lighter,lighthouse,lightning,lightning bolt,lightning mcqueen,lightning rod,lightsaber,lilac,lily,lily pad,lilypad,limbo,lime,limousine,line,link,lion,lion king,lip balm,lip stick,lips,lipstick,lipstick mark,lisa simpson,lisbon,list,listen,litter box,liver,living room,living statue,lizard,lizard tongue,llama,loading,loading screen,loaf,loafers,lobby,lobster,lobster roll,loch ness,loch ness monster,lock,lock and key,lock box,lock screen,lock smith,locker,locket,log,log cabin,log fire,log flume,login,logo,loki,lollipop,london,london eye,lonely,long coat,long jump,look,loop,loot,lorry,los angeles,loser,loss,lost and found,lotion,lottery,lotus,loud,loudspeaker,lounge,louvre,love,love letter,low,low battery,luck,lucky,lucky charm,luggage,luggage cart,luigi,lullaby,lumberjack,lunar eclipse,lunar rover,lunch,lunch box,lunch break,lunch lady,lunch tray,lunchbox,lung,lungs,lute,luxury,lynx,lyre,lyrics,mac,mac and cheese,macaron,macaroni,macaw,mace,machete,machine,machine gun,macho,machu picchu,machu-picchu,mad scientist,madagascar,madrid,mafia,magazine,magazine rack,magic,magic carpet,magic hat,magic lamp,magic trick,magic wand,magician,magma,magnet,magnifier,magnifying glass,magpie,maid,mail,mail box,mail carrier,mail truck,mailbag,mailbox,mailman,majority,makeup,malaysia,mall,mallet,mammoth,man,man cave,manatee,mandrill,mane,mango,manhole,manicure,mannequin,mansion,manta ray,mantis,manure,many,map,map pin,maple,maple leaf,maple syrup,maple tree,maracas,marathon,marble,march,marching band,margarine,marge simpson,marigold,marimba,marina,marines,mario,marionette,mark zuckerberg,marker,market,markiplier,marmalade,marmot,marriage,mars,marsh,marshmallow,martial arts,mascara,mascot,mashed peas,mashed potato,mashed potatoes,mask,masquerade,massage,mat,match,matchbox,matches,math,mathematics,mattress,mayonnaise,mayor,maze,mcdonalds,meadow,meal,mean,measure,measuring tape,meat,meat ball,meat grinder,meatball,meatloaf,mechanic,mechanical pencil,medal,medal podium,medal ribbon,median,medication,medicine,meditation,medusa,meerkat,megaphone,melon,melt,meme,memory,menorah,menu,mercedes,merch,mercury,merengues,meringue,mermaid,mermaid tail,merry go round,message,message in a bottle,messy,metal,metal detector,meteor,meteorite,metro,metronome,mexico,mexico city,miami,michael jackson,michael jordan,mickey mouse,microphone,microphone stand,microscope,microsoft,microwave,middle,midnight,military,milk,milk bottle,milk carton,milk mustache,milk shake,milkman,milkshake,milky way,millipede,mime,mind reader,mine,minecraft,miner,minesweeper,mini fridge,mini golf,mini van,miniclip,minigolf,minion,minivan,mink,minority,minotaur,mint,minute,miracle,mirage,mirror,mirror car,mirror image,missile,mist,mistletoe,mitten,mittens,mixer,mixing bowl,mixtape,moat,moby dick,model,modern,mohawk,molar,mold,mole,molecule,mona lisa,monarch butterfly,monastery,monday,money,money bag,money tree,mongolia,mongoose,monk,monkey,monkey bars,monocle,monorail,monster,mont blanc,moo,mood ring,moon,moon bounce,moon landing,moon light,moonwalk,moose,mop,mop bucket,moped,morgan freeman,morning,morning coffee,morocco,morse code,morty,mosaic,moscow,mosquito,mosquito bite,moss,motel,moth,moth ball,mothball,mother,mother goose,motherboard,motivation,motor,motorboat,motorcycle,mount everest,mount fuji,mount rushmore,mountain,mountain bike,mountain biking,mountain goat,mouse,mouse hole,mouse pad,mouse trap,mousepad,mousetrap,mouth,movement,movie,movie star,movie theater,mow,mozart,mozzarella,mr. bean,mr. meeseeks,mrbeast,mtv,mud,mud bath,mud pie,mud puddle,muddy,muesli,muffin,mug,mug shot,mugshot,mule,multiplication,mumbai,mummy,murderer,muscle,muscle man,museum,museum tour,mushroom,mushroom cloud,mushroom house,music,music box,music note,music notes,music video,musician,musket,mustache,mustard,muzzle,mystery,nachos,nail,nail file,nail polish,name tag,nanny,nap,nap time,napkin,napoleon,narnia,narwhal,nasa,nascar,nature,navy,nba,nebula,neck,neck pillow,necklace,necktie,nectarine,needle,negative,neighbor,neighborhood,nemo,neon,nepal,nephew,neptune,nerd,nervous,nest,nest egg,net,netflix,nether,netherlands,network,neutron,new,new moon,new year,new york,new zealand,news,newspaper,newspaper stand,newt,nfl,niagara falls,nicaragua,nickel,nicolas cage,niece,nigeria,night,night club,night light,night owl,night sky,nightclub,nightgown,nightingale,nightlight,nightmare,nightstand,nike,ninja,ninja star,nintendo,nintendo switch,nitrogen,nod,noise,noob,noodle,noodle soup,noodles,noon,noose,north,north america,north korea,north pole,north sea,northern lights,norway,nose,nose bleed,nose hair,nose ring,nosebleed,nostril,nostrils,notch,note,notebook,notepad,notepad paper,nothing,notification,notre-dame,novel,nuclear,nucleus,nugget,nuke,nun,nunchucks,nurse,nursery,nut,nut and bolt,nutcracker,nutella,nutmeg,nutshell,oak,oak tree,oar,oasis,oatmeal,obelix,oboe,observatory,obsidian,ocarina,ocean,ocean wave,ocelot,octagon,octopus,office,offline,ogre,oil,oil lamp,oil painting,oil rig,oil spill,oktoberfest,olaf,old,old man,olive,olive oil,olympics,omelet,omelette,one way,onion,onion powder,onion ring,online,open,open book,opera,orange,orange juice,orange peel,orange tree,orangutan,orbit,orca,orchard,orchestra,orchid,oreo,organ,origami,origami crane,oriole,ornament,osprey,ostrich,ostrich egg,otter,out of order,outer space,outlaw,outlet,outside,oval,oven,oven mitt,overalls,overpass,overtime,overwatch,overweight,owl,owl eyes,owlet,ox,oxygen,oyster,ozone,pacific,pacifier,package,pac-man,pad,pad thai,paddle,paddle ball,paddle boat,padlock,paella,page,pageant,pain,paint,paint a wall,paint ball gun,paint can,paint roller,paint splash,paintball,paintbrush,painter,painting,pair,pajamas,pakistan,palace,palette,palm,palm leaf,palm tree,pan,pan cake,pan flute,pan pipe,panama,pancake,pancake stack,panda,pandemic,panini,panpipes,panther,panther cub,pantry,pants,pantyhose,paparazzi,papaya,paper,paper airplane,paper bag,paper cut,paper doll,paper plane,paper plate,paper towel,paper towel roll,paper towels,paperclip,parachute,parachute pants,parade,paradise,paragliding,paraguay,parakeet,parallel,paramedic,parasol,parcel,parents,paris,park,parka,parking,parking lot,parking meter,parkour,parmesan,parrot,parsley,parsnip,party,party bus,party hat,party popper,passenger,passion fruit,passport,password,pasta,pastry,pasture,path,patient,patio,patrick,patriot,pause,pavement,paw,paw print,pawn,paypal,pea,pea pod,peace,peace sign,peach,peach tree,peacock,peak,peanut,peanut butter,peanut shell,pear,pearl,pearl necklace,peas,peasant,pebble,pecan,pecan pie,pedal,pedicure,peeler,peg leg,pegasus,pelican,pen,pen and paper,pen pal,pencil,pencil box,pencil case,pencil sharpener,pendulum,penguin,peninsula,penne,penny,pensioner,pentagon,peppa pig,pepper,pepper grinder,pepper spray,pepperoni,pepsi,perfume,perfume bottle,period,periodic table,periscope,person,peru,pesto,pet food,pet rock,pet shop,petal,petri dish,pewdiepie,pharaoh,pharmacist,pharmacy,pheasant,philippines,philosopher,phineas and ferb,pho,phoenix,phone,phone booth,phone call,photo,photo album,photo booth,photo frame,photobomb,photograph,photographer,photoshop,physics,pianist,piano,piano bench,piano keys,picasso,piccolo,pickaxe,pickle,pickle jar,pickup truck,picnic,picnic basket,picnic table,picture,picture frame,pie,pie chart,pier,pig,pig pen,pig tail,pigeon,piggy bank,piglet,pigsty,pikachu,pike,pill,pillar,pillow,pillow case,pillow fight,pillow fort,pillowcase,pilot,pimple,pin,pinata,pinball,pinch,pine,pine apple,pine cone,pine needle,pine tree,pineapple,ping pong,pink,pink elephant,pink panther,pinky,pinocchio,pinwheel,pipe,piranha,pirate,pirate flag,pirate hat,pirate ship,pistachio,pistol,piston,pit stop,pita,pitcher,pitchfork,pixel,pixie,pizza,pizza box,pizza cutter,pizza delivery,pizza hut,pizza oven,pizza slice,placard,placemat,plague,plague doctor,plains,plane,plane ticket,planet,plank,plankton,plant,plant food,plant pot,plant pot saucer,plantation,plaster,plastic,plastic bag,plastic surgery,plastic wrap,plate,platform,platypus,play,play dough,player,playground,playing card,playstation,plexiglass,pliers,plow,plug,plug socket,plum,plumber,plunger,pluto,pocket,pocket knife,pocket watch,podcast,poet,pogo stick,point,poison,poison ivy,poisonous,poke,pokemon,poker,poland,polar bear,polar ice,pole,pole vault,polecat,police,police badge,police car,police station,policeman,polka dots,pollen,pollution,polo,poltergeist,polygon,pom pom,pomegranate,pompeii,poncho,pond,pong,pony,pony tail,ponytail,poodle,pool,pool party,pool table,poop,poor,pop,pop corn,pop star,pop up book,popcorn,popcorn bucket,popcorn machine,pope,popeye,poppy,popsicle,popsicle stick,popular,porch,porcupine,pork,pork chop,porky pig,porridge,porsche,port,portal,portrait,portugal,poseidon,positive,possessed,possum,post box,post office,postcard,poster,postman,pot,pot belly,pot of gold,pot roast,potato,potato chip,potato peeler,potato sack race,pothole,potion,pottery,pouch,pound,pour,poutine,powder,power,power bank,power drill,power line,power lines,power nap,power outlet,power plant,prague,prairie,prank,prawn,pray,prayer,prayer beads,praying mantis,preach,pregnant,present,president,press,pretzel,pretzel stick,price,price tag,priest,prime meridian,prince,princess,principal,pringles,printer,prism,prison,prison cell,prisoner,prize,pro,procrastination,professor,profit,programmer,projector,promotion,propeller,prosciutto,protect,protection,protein,protest,protester,protractor,proud,provoke,prune,pterodactyl,pub,puberty,pudding,puddle,puddle jump,puerto rico,puffin,pug,pull,pulley,pullover,puma,pumba,pump,pumpkin,pumpkin patch,pumpkin pie,punch,punching bag,punishment,punk,pupil,puppet,puppet show,puppy,puppy love,purity,purple,purple cow,purple grapes,purr,purse,purse strap,push,push up,puss in boots,puzzle,pylon,pyramid,pyramid of giza,python,qr code,quail,quarantine,quarter,quarterback,queen,queen bee,queen elizabeth,quesadilla,question,queue,quiche,quicksand,quiet,quill,quilt,quiver,quokka,rabbit,rabbit hole,raccoon,race,race car,race track,racecar,racetrack,racket,radar,radiation,radiator,radio,radish,raft,rafting,rag,rage,rail,railroad,railroad crossing,railway,rain,rain boots,rain cloud,rain coat,rain dance,rain drop,rain gauge,rainbow,rainbow flag,raincoat,raindrop,rainforest,rainy day,raisin,rake,ram,ramen,ramp,ranch,rap,rapier,rapper,rapunzel,rare,raspberry,rat,rat race,rattle,rattle snake,rattlesnake,raven,ravioli,razor,razorblade,read,read a book,reading,reading glasses,real estate,reality,reaper,receipt,reception,receptionist,recess,recipe,recliner,record,record player,recorder,rectangle,recycling,red,red carpet,red light,red panda,red pepper,red sea,reddit,redditor,redstone,reed,reeds,reef,reel,referee,referee whistle,reflection,refresh,refrigerator,rehearsal,reincarnation,reindeer,reindeer sleigh,relationship,relax,relay race,religion,remote,remote control,renaissance,repeat,report card,reporter,reptile,republican,rescue,resort,rest,restaurant,retail,retirement,retirement home,revenge,revolver,rewind,rhino,rhinoceros,rhombus,rhubarb,rib,rib cage,ribbon,rice,rice bowl,rice cake,rich,rick,rickshaw,riddle,ride,ridge,rifle,right,rim,ring,ring finger,ring toss,ringtone,rio de janeiro,riot,ripe,risk,risotto,river,river bank,road,road map,road sign,road trip,road work,roadblock,roadkill,roadrunner,roast beef,roast chicken,roast marshmallow,robber,robbie rotten,robe,robin,robin hood,roblox,robot,robot arm,rock,rock band,rock climbing,rock garden,rock paper scissors,rock pool,rock star,rocket,rocket launch,rocket league,rocket ship,rocking chair,rocking horse,rockstar,rodeo,rolex,roll,roller coaster,roller derby,roller skates,rollerblade,rollerblades,rolling dice,rolling pin,romance,romania,rome,romeo and juliet,roof,rooftop,room,room service,rooster,root,root beer,rope,rope swing,rose,rose bush,rose petal,rotten,rough,round,round table,roundabout,router,row,rowboat,rowing,royal,rubber,rubber band,rubber boots,rubber chicken,rubber duck,rubber glove,rubiks cube,rubik's cube,ruby,rudder,rug,rugby,rugby ball,ruins,ruler,rumor,run,rune,running shoes,running water,rush hour,russia,rye bread,sack,sad,sad face,saddle,safari,safe,safe house,safety clip,safety goggles,safety pin,sail,sailboat,sailing,sailor,salad,salad bowl,salamander,salami,sale,salesman,saliva,salmon,salsa,salt,salt shaker,salt water,saltwater,salute,samsung,samurai,san francisco,sand,sand art,sand box,sand castle,sand dollar,sandal,sandals,sandbag,sandbox,sandcastle,sandpaper,sandpaper block,sandstorm,sandwich,sandwich bag,sandy cheeks,santa,santa claus,santa hat,sapling,sapphire,sardine,sardines,sari,sash,sasquatch,satan,satellite,satellite dish,saturn,sauce,saudi arabia,sauerkraut,sauna,sausage,savanna,savannah,save,saw,sawdust,saxophone,scab,scaffold,scale,scales,scalpel,scanner,scar,scarecrow,scarecrow hat,scared,scarf,scary,scavenger hunt,scent,scepter,school,school bell,school bus,school desk,science,science fair,scientist,scimitar,scissors,scone,scooby doo,scoop,scooter,score,scorpion,scotland,scrabble,scrambled eggs,scrapbook,scratch,scream,screen,screw,screwdriver,scribble,scroll,scuba,scuba diving,sculptor,sculpture,scythe,sea,sea horse,sea lion,sea monster,sea shell,sea turtle,sea urchin,seafood,seagull,seahorse,seal,search,seashell,seasick,season,seat,seat belt,seatbelt,seaweed,second,second hand,secret,secretary,section,security,security camera,security guard,sedan,seed,seesaw,segway,seizure,selfie,seltzer,semicircle,senegal,sensei,sensor,seoul,serbia,server,sesame,sew,sewer,sewing machine,shades,shadow,shadow puppet,shaggy,shake,shakespeare,shallow,shampoo,shanghai,shape,share,shark,shark fin,shark tank,sharpener,shave,shave ice,shaving cream,shawl,shears,shed,sheep,sheep dog,sheet,shelf,shell,shell fish,shepherd,sheriff,sherlock holmes,shield,shih tzu,shin,ship,shipwreck,shirt,shish kebab,shock,shoe,shoe box,shoe lace,shoebox,shoehorn,shoelace,shogun,shoot,shooter,shooting star,shop,shopping,shopping bag,shopping cart,shopping list,shopping mall,shore,short,short cut,shortcake,shorts,shot glass,shot put,shotgun,shoulder,shout,shovel,shower,shower cap,shower curtain,shower door,shower gel,shower head,shower time,shrek,shrew,shrimp,shrimp cocktail,shrub,shrug,shuttle,shuttlecock,shy,siberia,sick,sick day,side kick,side walk,sideburns,sidewalk,sieve,sign,sign language,signal,signature,signpost,silence,silkworm,silly,silo,silver,silver spoon,silver ware,silverware,sim card,sing,singapore,singer,singing,sink,sinkhole,sip,siren,sit,sit up,sitar,six pack,skate,skate board,skate park,skateboard,skateboard ramp,skateboarder,skateboarding,skates,skeleton,skeleton key,ski,ski goggles,ski jump,ski lift,ski mask,ski pole,ski resort,skiing,skillet,skin,skinny,skip,skirt,skis,skittles,skribbl.io,skrillex,skull,skull and bones,skunk,skunk cub,sky,sky diver,skydiving,skyline,skype,skyscraper,slam,slap,slave,sled,sledge,sledgehammer,sleep,sleep mask,sleeping bag,sleeping beauty,sleepover,sleepwalk,sleepy,sleeve,sleigh,sleigh ride,slide,slime,slingshot,slinky,slip,slippers,slippery,slope,sloppy joe,slot machine,sloth,slovakia,slow,slow motion,slug,slumber party,slump,smart,smartphone,smartwatch,smell,smile,smiley face,smoke,smoke detector,smoke signal,smoothie,smug,snack,snack bar,snail,snail mail,snake,snake bite,snake charmer,snapchat,snare drum,sneak,sneakers,sneeze,sneeze guard,sniper,snoop dogg,snoopy,snore,snorkel,snow,snow angel,snow boots,snow cone,snow globe,snow leopard,snow plow,snow shovel,snow white,snowball,snowball fight,snowboard,snowboarding,snowflake,snowman,snowmobile,snowstorm,soap,soap bar,soap box,soap dish,soap opera,soap suds,soccer,soccer field,soccer goal,social media,socialism,sock,sock puppet,socket,socks,soda,sofa,softball,software,soil,solar eclipse,solar flare,solar panel,solar system,soldier,somalia,sombrero,son,song,sonic,soot,sorcerer,sore throat,sound,soup,soup bowl,south,south africa,south america,south korea,south park,south pole,souvenir,soviet union,soy,soy sauce,space,space alien,space ship,space shuttle,space station,space suit,spaceship,spade,spaghetti,spain,spam,spank,spark,spark plug,sparkler,sparkles,sparrow,spartacus,spatula,spawn,speaker,speaker phone,spear,speech,speed,speed bump,speedboat,speedometer,spell book,spelunker,spend,sphinx,sphinx statue,spice,spicy,spider,spider man,spider monkey,spider web,spiderman,spike strips,spill,spin,spinach,spindle,spine,spinning top,spiral,spirit level,spit,spit ball,splash,split,spoiler,sponge,sponge bob,sponge cake,sponge cake slice,sponge mop,spongebob,spool,spoon,spoon fork,spore,sport car,sports,sports bra,sports car,sports fan,spot,spotify,spotlight,spray,spray bottle,spray paint,spread,spring,spring break,spring coil,spring roll,spring roll plate,sprinkler,sprinkles,sprint,sprite,sprout,spur,spy,spyglass,square,square dance,squash,squash racket,squat,squeaky toy,squeal,squeeze,squid,squidward,squirrel,sri lanka,sriracha,stab,stable,stadium,staff,stag,stage,stain,stained glass,stair case,staircase,stairs,stalactite,stalin,stamp,stamp collection,stand,stand up comedy,stapler,stapler pin,star,star fish,star gazing,star light,star wars,starbucks,stare,starfish,starfruit,start,statue,statue of liberty,steak,steak knife,steal,steam,steam engine,steam train,steamboat,steampunk,steering wheel,stegosaurus,stem,stencil,step,stephen hawking,stepladder,stereo,stethoscope,steve jobs,stew,stick,stick figure,stick man,sticker,sticky note,stiletto,sting,stingray,stink,stink bug,stir,stitch,stock,stocking,stockings,stomach,stone,stone age,stoned,stonehenge,stool,stop,stop light,stop sign,stopwatch,stopwatch timer,store,stork,storm,storm cloud,storm drain,storybook,stove,straw,straw berry,straw hat,strawberry,strawberry jam,stream,streamer,street,street food,street lamp,street light,streetcar,streetlight,strength,stress,stretch,strike,string,string cheese,string lights,stroller,strong,stubble,student,studio,study,stuffing,stump,stunt,sturgeon,stylus,sub sandwich,submarine,submarine sandwich,subtraction,suburbs,subway,suck,sudoku,suez canal,sugar,sugar bowl,sugar cube,suit,suit case,suitcase,summer,summer camp,sumo,sun,sun flower,sun glasses,sun hat,sun lamp,sun ray,sun tan,sunbeam,sunburn,sundae,sundial,sunflower,sunglasses,sunglasses case,sunny,sunrise,sunroof,sunscreen,sunset,sunshade,sunshine,super glue,superhero,superman,supermarket,supernova,superpower,superstar,surf,surf wax,surface,surfboard,surfing,surgeon,surprise party,surprised,survivor,susan wojcicki,sushi,suspenders,suv,swag,swamp,swamp monster,swan,swarm,sweat,sweatband,sweater,sweatpants,sweatshirt,sweden,sweep,sweet potato,sweet tooth,swelling,swim,swim fins,swim ring,swimmer,swimming cap,swimming pool,swimsuit,swing,swing dance,swiss army knife,swiss cheese,switch,switzerland,sword,swordfish,sydney,sydney opera house,symmetry,symphony,syria,syringe,syrup,table,table lamp,table manners,table tennis,tablecloth,tablet,tabletop,taco,taco bell,tadpole,tag,tail,tail light,tailor,tails,taiwan,taj mahal,take off,talent show,talk,tall,tambourine,tambourine shake,tampon,tandem bike,tangerine,tangled,tank,tank top,tanzania,tap dance,tape,tape measure,tape recorder,tapeworm,tapioca,tapir,tarantula,tardis,target,tart,tarzan,taser,taste,tater tot,tater tots,tattoo,tax,taxi,taxi driver,tea,tea bag,tea kettle,tea party,tea time,teacher,teacup,team,team spirit,teamwork,teapot,tear,teaspoon,tech support,teddy bear,teddy bear picnic,teddy bear shop,tee,teenager,teeth,teeth brushing,telegraph,telephone,telescope,telescope view,teletubby,television,temperature,temple,tennis,tennis ball,tennis court,tennis racket,tennis shoe,tent,tent peg,tentacle,terminator,termite,terraria,tesla,test tube,tetris,texas,text,text message,textbook,thailand,thanksgiving,thanos,the avengers,the beatles,the rock,theater,theatre,theremin,thermometer,thermos,thick,thief,thigh,thimble,thin,think,thirst,thirsty,thor,thorn,thread,thread spool,throat,throne,throw,thug,thumb,thumbs down,thumbs up,thumbtack,thunder,thunderstorm,tiara,tibet,tick,ticket,tickets,tickle,tidal wave,tide,tie,tiger,tiger stripes,tights,tiktok,tile,time,time bomb,time machine,time travel,timer,timpani,tin can,tin man,tin soldier,tinfoil,tinsel,tiny,tip,tipi,tiptoe,tiramisu,tire,tired,tissue,tissue box,titanic,title,toad,toast,toast rack,toast speech,toaster,toddler,toe,toe nail,toenail,toffee,tofu,toga,toilet,toilet bowl,toilet brush,toilet paper,toilet roll,toilet seat,token,tokyo,toll booth,tom brady,tom cat,tom hanks,tomato,tomato plant,tomato sauce,tomb,tombstone,tongs,tongue,tonsils,tool,tool belt,tool shed,toolbox,toolkit,tooth,tooth brush,tooth decay,tooth fairy,tooth paste tube,toothbrush,toothpaste,toothpick,top,top hat,top secret,torch,tornado,tornado warning,toronto,torpedo,torso,tortilla,tortoise,totem,totem pole,totoro,toucan,touch,tough,tour guide,tourist,tow rope,tow truck,towel,towel rack,tower,tower bridge,tower of pisa,town,town hall,toxic,toxic waste,toy,toy box,toy car,toy soldier,toy story,toyota,track,tractor,trade,traffic,traffic cone,traffic jam,traffic light,trail,trail mix,trailer,trailer park,train,train station,train track,tram,trampoline,translate,translator,trap,trapdoor,trapezoid,trash,trash bag,trash can,trash talk,travel,traveler,tray,treadmill,treadmill belt,treasure,treasure chest,treasure hunt,treasure map,tree,tree branch,tree frog,tree stump,treehouse,trellis,trench,trench coat,trend,t-rex,triangle,triathlon,triceratops,trick,trick or treat,trick shot,tricycle,trident,trigger,trip,triplets,tripod,troll,trolley,trombone,trophy,trophy case,tropical,tropical fish,trousers,trout,trowel,trowel tool,truck,truck driver,trucker,truffle,trump,trumpet,trumpet horn,trunk,trunk car,t-shirt,tsunami,tuba,tube,tug,tug boat,tug of war,tugboat,tulip,tumbleweed,tumor,tuna,tundra,tuning fork,tunnel,turban,turd,turkey,turkey country,turkey dinner,turn,turnip,turntable,turret,turtle,turtle shell,turtleneck,tusk,tutor,tutu,tuxedo,tv remote,tweety,tweezers,twig,twin,twins,twirl,twister,twitch,twitter,type,typewriter,typhoon,udder,ufo,uganda,ugly,ukraine,ukulele,uluru,umbrella,umbrella stand,umpire,uncle,under water,underground,underwear,underweight,undo,unibrow,unicorn,unicycle,uniform,uninhabited,united kingdom,universe,university,upgrade,upset,upside down,upstairs,uranus,urn,uruguay,usa,usain bolt,usb,utility pole,vacation,vaccine,vacuum,vacuum bag,vacuum cleaner,valentine,valley,vampire,vampire bat,van,van gogh,vanilla,vanish,vape,vase,vatican,vault,vault boy,vector,vegetable,vegetarian,veggie burger,vehicle,veil,vein,velcro,velociraptor,vending machine,venezuela,venice,venomous,vent,ventilation,venus,venus flytrap,vertical,vest,veterinarian,vial,victim,victory,video,video call,video game,video store,video tape,vienna,vietnam,village,villain,vin diesel,vine,vinegar,vineyard,vinyl,vinyl record,viola,violence,violet,violin,virtual reality,virus,vise,vision,visor,vitamin,vladimir putin,vlogger,vodka,volcano,volleyball,volume,volunteer,vomit,voodoo,voodoo doll,vortex,vote,vr headset,vulture,vulture chick,vulture eye,vuvuzela,waffle,waffle iron,wagon,waist,waistcoat,waiter,waitress,wake up,wakeboard,wales,walk,walk the plank,walkie talkie,walking stick,wall,wall clock,wall paper,wall street,wallaby,wall-e,wallet,wallpaper,walnut,walrus,waluigi,wand,wanted poster,war,war paint,wardrobe,warehouse,wario,warlock,warm,warm up,warning,warrior,wart,warthog,wasabi,wash,washing machine,washington,wasp,wastebasket,wasteland,watch,watch tower,water,water balloon,water bottle,water bucket,water buffalo,water cooler,water cycle,water fountain,water gun,water heater,water jug,water lily,water lily pad,water melon slice,water park,water polo,water skiing,water slide,water tower,waterbed,waterfall,watering can,watermelon,wave,wave hello,wax,wax figure,weak,weakling,wealth,weapon,weasel,weather,weather forecast,weather vane,weatherman,web,webcam,website,wedding,wedding bells,wedding cake,wedding dress,wedding gown,wedding ring,wedge,weed,weight,weight loss,weightlifting,welcome mat,welder,welding mask,well,werewolf,west,western,wet,wetsuit,whale,whale shark,whale tail,wharf,whatsapp,wheat,wheel,wheel barrow,wheel chair,wheelbarrow,wheelchair,whip,whipped cream,whirlpool,whisk,whisker,whiskers,whiskey,whisper,whistle,whistle blow,white,white flag,white house,whiteboard,whole,wife,wifi,wig,wig stand,wiggle,wild west,wildcat,wildfire,william shakespeare,william wallace,willow,wind,wind chime,wind farm,wind mill,wind sock,wind turbine,windbreaker,windmill,windmill farm,window,window blinds,window box,window seat,window sill,windows,windowsill,windshield,windshield wiper,windshield wipers,windsock,windstorm,windsurfing,wine,wine bottle,wine cellar,wine glass,wine rack,wing,wingnut,wink,winner,winnie the pooh,winter,winter coat,wire,wire cable,wire cutter,wireless,wish,wish list,wishbone,wishing well,witch,witch broom,witch hat,witness,wizard,wizard hat,wok,wolf,wolf pack,wolverine,woman,wombat,wonder woman,wonderland,wood,wood chipper,wood pile,woodchuck,wooden spoon,woodpecker,wool,wool hat,work,work out,workbench,workout,workplace,workshop,world,world map,world record,worm,worm hole,worried,wound,wrap,wrapping,wrapping bow,wrapping paper,wreath,wrecking ball,wrench,wrestler,wrestling,wrinkle,wrist,wrist band,wristband,wristwatch,write,writer,wwe,xbox,xerox,x-ray,xylophone,yacht,yahtzee,yak,yam,yard sale,yardstick,yarn,yawn,year,yearbook,yell,yellow,yellow submarine,yeti,yield sign,yin and yang,yoda,yoga,yoga class,yoga mat,yoga pose,yogi bear,yogurt,yolk,yoshi,young,youtube,youtuber,yo-yo,zebra,zebra crossing,zebra fish,zelda,zeppelin,zeus,zigzag,zimbabwe,zip line,zip tie,zipline,zipper,zipper pull,zodiac sign,zombie,zombie hand,zoo,zookeeper,zoom,zoom call,zorro,zucchini,zuma`;
  const baseWords = [...new Set(BASE.split(",").map(w => w.trim().toLowerCase()).filter(Boolean))];

  // ---------- small helpers ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  function parseList(text) {
    return text.split(/[,\n]+/).map(w => w.trim().toLowerCase().replace(/\s+/g, " ")).filter(Boolean);
  }

  // Turn a typed/pasted hint into one clean pattern: "_" = blank, " " = word gap.
  function normalize(raw) {
    let s = raw.toLowerCase().replace(/[?.*]/g, "_").replace(/\t/g, " ").trim();
    if (!s) return "";
    const words = s.split(/\s{2,}/);
    const spaced = words.every(w => /^\S( \S)*$/.test(w));
    if (spaced && words.some(w => w.includes(" "))) {
      return words.map(w => w.replace(/ /g, "")).join(" ");
    }
    return s.replace(/\s+/g, " ");
  }

  function fits(word, pat) {
    if (word.length !== pat.length) return false;
    for (let i = 0; i < pat.length; i++) {
      const p = pat[i], c = word[i];
      if (p === "_") { if (c === " " || c === "-") return false; }
      else if (p !== c) return false;
    }
    return true;
  }

  const revealed = p => (p.match(/[^_ ]/g) || []).length;
  const shape = p => p.replace(/[^ ]/g, "_");

  // ---------- reading the game page ----------
  // Returns the hint as a pattern like "__a__ ___", or null if it isn't on the page.
  function readHint() {
    const root = document.querySelector("#game-word");
    if (root) {
      const cells = root.querySelectorAll(".hints .hint");
      if (cells.length) {
        return [...cells].map(c => {
          const t = c.textContent.trim().toLowerCase();
          return t === "" ? " " : t === "_" ? "_" : t[0];
        }).join("").replace(/\s+/g, " ").trim();
      }
      const h = root.querySelector(".hints");
      if (h && h.textContent.trim()) return normalize(h.textContent.replace(/[0-9]/g, ""));
    }
    const old = document.querySelector("#currentWord"); // older skribbl layout
    if (old && old.textContent.trim()) return normalize(old.textContent);
    return null;
  }

  function chatMessages() {
    const chat = document.querySelector("#game-chat .chat-content") || document.querySelector("#boxMessages");
    return chat ? [...chat.querySelectorAll("p")] : [];
  }

  // ---------- state ----------
  let lastAuto = null;      // last hint read from the game
  let manual = null;        // what the user typed, if they overrode the hint
  let found = false;        // whether the hint was found on the page
  let lastKey = "";
  const wrong = new Set();  // wrong guesses seen in chat this round
  const seen = new WeakSet();

  function newRound() {
    wrong.clear();
    manual = null;
    chatMessages().forEach(p => seen.add(p)); // ignore chat from before this round
  }

  function readChat() {
    for (const p of chatMessages()) {
      if (seen.has(p)) continue;
      seen.add(p);
      // Player messages look like <b>Name: </b><span>guess</span>; system messages have no <span>.
      const b = p.querySelector("b"), s = p.querySelector("span");
      if (!b || !s) continue;
      const g = s.textContent.trim().toLowerCase().replace(/\s+/g, " ");
      if (g && g.length <= 40) wrong.add(g);
    }
  }

  // ---------- panel ----------
  const host = document.createElement("div");
  host.id = "skribbl-hint-helper";
  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `
  <style>
    :host { all: initial; }
    .panel {
      position: fixed; z-index: 2147483646; width: 290px;
      font: 13px/1.4 system-ui, "Segoe UI", sans-serif; color: #1f2430;
      background: #fff; border: 2px solid #1f2430; border-radius: 12px;
      box-shadow: 0 6px 20px rgba(0,0,0,.25); overflow: hidden;
    }
    .head { display: flex; align-items: center; gap: 8px; padding: 7px 10px; background: #f5c518; color: #2a2100; cursor: move; user-select: none; }
    .title { font-weight: 700; flex: 1; }
    .count { font-size: 12px; }
    .btn { font: inherit; font-size: 12px; border: 1.5px solid #1f2430; background: #fff; color: #1f2430; border-radius: 6px; padding: 0 8px; line-height: 20px; cursor: pointer; }
    .btn:hover { background: #fff6cc; }
    .body { padding: 10px; display: flex; flex-direction: column; gap: 8px; }
    .panel.min .body { display: none; }
    .hint { width: 100%; box-sizing: border-box; font: 700 16px/1 Consolas, monospace; letter-spacing: .12em; padding: 8px; border: 1.5px solid #d8dce5; border-radius: 8px; color: #1f2430; background: #fff; }
    .hint:focus { outline: none; border-color: #2d5bd7; }
    .status { font-size: 12px; color: #5d6577; }
    .status.warn { color: #b3261e; }
    .results { display: flex; flex-wrap: wrap; gap: 5px; max-height: 260px; overflow: auto; }
    .chip { font: 500 13px Consolas, monospace; padding: 4px 8px; border: 1.5px solid #d8dce5; border-radius: 6px; background: #fff; color: #1f2430; cursor: pointer; }
    .chip:hover { border-color: #2d5bd7; color: #2d5bd7; }
    .chip.custom { border-color: #f5c518; }
    .chip.copied { background: #f5c518; border-color: #f5c518; color: #2a2100; }
    .empty, .more { color: #5d6577; font-size: 12px; }
    .crossed { font-size: 12px; color: #5d6577; display: flex; gap: 6px; align-items: baseline; }
    .crossed[hidden] { display: none; }
    .tip { font-size: 12px; color: #5d6577; }
    .tip.warn { color: #b3261e; }
    .crossed span { flex: 1; text-decoration: line-through; overflow-wrap: anywhere; }
    details summary { cursor: pointer; font-size: 12px; font-weight: 600; }
    textarea { width: 100%; box-sizing: border-box; min-height: 60px; margin-top: 6px; resize: vertical; font: 12px Consolas, monospace; padding: 6px; border: 1.5px solid #d8dce5; border-radius: 6px; }
  </style>
  <div class="panel">
    <div class="head">
      <span class="title">Hint Helper v1.2</span>
      <span class="count"></span>
      <button class="btn" data-act="min" title="Collapse / expand">–</button>
    </div>
    <div class="body">
      <input class="hint" spellcheck="false" autocomplete="off" placeholder="_ _ a _ _">
      <div class="status"></div>
      <div class="results"></div>
      <div class="tip">Click a word to send it in chat. Shift+click to just copy it.</div>
      <div class="crossed" hidden><span></span><button class="btn" data-act="clear">Clear</button></div>
      <details>
        <summary>Custom words</summary>
        <textarea spellcheck="false" placeholder="If the room uses custom words, paste them here (commas or new lines)."></textarea>
      </details>
    </div>
  </div>`;
  document.body.appendChild(host);

  const q = s => shadow.querySelector(s);
  const panel = q(".panel"), hintEl = q(".hint"), statusEl = q(".status"), resultsEl = q(".results");
  const countEl = q(".count"), crossedEl = q(".crossed"), customEl = q("textarea");

  // Stop the game from reacting to keys typed in the panel.
  ["keydown", "keyup", "keypress"].forEach(t => panel.addEventListener(t, e => e.stopPropagation()));

  customEl.value = store.get("shh-custom") || "";
  customEl.addEventListener("input", () => { store.set("shh-custom", customEl.value); render(); });

  hintEl.addEventListener("input", () => { manual = hintEl.value; render(); });

  q('[data-act="min"]').addEventListener("click", () => {
    panel.classList.toggle("min");
    q('[data-act="min"]').textContent = panel.classList.contains("min") ? "+" : "–";
    store.set("shh-min", panel.classList.contains("min") ? "1" : "");
  });
  if (store.get("shh-min")) { panel.classList.add("min"); q('[data-act="min"]').textContent = "+"; }

  q('[data-act="clear"]').addEventListener("click", () => { wrong.clear(); render(); });

  // Position + dragging
  function place(x, y) {
    x = Math.max(0, Math.min(window.innerWidth - 60, x));
    y = Math.max(0, Math.min(window.innerHeight - 40, y));
    panel.style.left = x + "px"; panel.style.top = y + "px";
  }
  try { const p = JSON.parse(store.get("shh-pos")); place(p.x, p.y); } catch (e) { place(window.innerWidth - 310, 90); }
  q(".head").addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    const r = panel.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    const move = ev => place(ev.clientX - dx, ev.clientY - dy);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      const r2 = panel.getBoundingClientRect();
      store.set("shh-pos", JSON.stringify({ x: r2.left, y: r2.top }));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  });

  function flash(btn) { btn.classList.add("copied"); setTimeout(() => btn.classList.remove("copied"), 800); }

  function copy(word, btn) {
    try { navigator.clipboard.writeText(word).then(() => flash(btn), () => {}); } catch (e) {}
  }

  // Types the word into the game's chat box and presses Enter for you.
  function tipMsg(text, warn) {
    const t = q(".tip");
    t.textContent = text;
    t.classList.toggle("warn", !!warn);
  }

  function sendToChat(word, btn) {
    const input =
      document.querySelector("#game-chat form input") ||
      document.querySelector('input[placeholder*="guess" i]') ||
      document.querySelector(".chat-form input, #game-chat input, #inputChat");
    if (!input) {
      copy(word, btn);
      tipMsg("Couldn't find the chat box, so the word was copied instead.", true);
      return;
    }
    // 1) Put the word in the chat box.
    input.focus();
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, word);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    // 2) "Press" Enter.
    const key = t => new KeyboardEvent(t, { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true });
    input.dispatchEvent(key("keydown"));
    input.dispatchEvent(key("keypress"));
    input.dispatchEvent(key("keyup"));
    // 3) If the game didn't take it, submit the chat form directly.
    setTimeout(() => {
      if (input.value === word) {
        const form = input.closest("form");
        if (form) {
          const ev = new Event("submit", { bubbles: true, cancelable: true });
          form.dispatchEvent(ev);
        }
      }
      setTimeout(() => {
        if (input.value === word) tipMsg('"' + word + '" is in the chat box. Press Enter to send it.', true);
        else tipMsg('Sent "' + word + '".');
      }, 150);
    }, 50);
    flash(btn);
  }

  // ---------- drawing the results ----------
  function render() {
    const pat = normalize(manual !== null ? manual : (lastAuto || ""));
    const custom = [...new Set(parseList(customEl.value))];
    const key = [pat, [...wrong].join("|"), custom.join("|"), found, manual !== null].join("#");
    if (key === lastKey) return;
    lastKey = key;

    statusEl.className = "status";
    if (manual !== null) statusEl.textContent = "Using what you typed. It switches back when the game hint changes.";
    else if (found) statusEl.textContent = "Reading the hint from the game automatically.";
    else { statusEl.textContent = "Can't find the hint on the page yet. Join a game, or type it here."; statusEl.classList.add("warn"); }

    const words = [...wrong];
    crossedEl.hidden = !words.length;
    crossedEl.querySelector("span").textContent = words.join(", ");

    resultsEl.innerHTML = "";
    if (!pat) { countEl.textContent = ""; return; }

    const customSet = new Set(custom);
    const pool = [...custom, ...baseWords.filter(w => !customSet.has(w))];
    const matches = pool.filter(w => fits(w, pat) && !wrong.has(w));
    matches.sort((a, b) => (customSet.has(b) - customSet.has(a)) || a.localeCompare(b));
    countEl.textContent = `${matches.length} fit`;

    if (!matches.length) {
      resultsEl.innerHTML = '<div class="empty">No words on the list fit. If the room uses custom words, add them below.</div>';
      return;
    }
    const LIMIT = 200;
    for (const w of matches.slice(0, LIMIT)) {
      const b = document.createElement("button");
      b.className = "chip" + (customSet.has(w) ? " custom" : "");
      b.textContent = w;
      b.title = "Click to send in chat (Shift+click to just copy)";
      b.addEventListener("click", e => e.shiftKey ? copy(w, b) : sendToChat(w, b));
      resultsEl.appendChild(b);
    }
    if (matches.length > LIMIT) {
      const m = document.createElement("div");
      m.className = "more";
      m.textContent = `+${matches.length - LIMIT} more. They narrow down as letters appear.`;
      resultsEl.appendChild(m);
    }
  }

  // ---------- watching the game ----------
  function tick() {
    const auto = readHint();
    found = auto !== null && auto !== "";
    if (found && auto !== lastAuto) {
      const isNew = lastAuto === null || shape(auto) !== shape(lastAuto) || revealed(auto) < revealed(lastAuto);
      if (isNew) newRound();
      lastAuto = auto;
      manual = null;
      hintEl.value = auto;
    }
    readChat();
    render();
  }

  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; tick(); }, 120);
  };
  new MutationObserver(schedule).observe(document.body, { subtree: true, childList: true, characterData: true });
  setInterval(tick, 1500); // backup check
  tick();
})();
