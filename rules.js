class Start extends Scene {
    create() {
        this.engine.inventory = {cash: 0, guitar: true, fish: 0};
        this.engine.energy = false;
        this.engine.purchased_coffee = false;
        this.engine.light = false;
        this.engine.setTitle(this.engine.storyData.Title); // DONE TODO: replace this text using this.engine.storyData to find the story title
        this.engine.show(`You hear a tiny "meow" and stop the car. It sounds like it is coming from the city outskirts. You have nothing on you but your guitar, but you aren't planning to leave until you have a cat in tow.`);
        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); // DONE TODO: replace this text by the initial location of the story
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key]; // DONE TODO: use `key` to get the data object for the current story location
        this.engine.show(locationData['Body']); // DONE TODO: replace this text by the Body of the location data

        if("Choices" in locationData) { // DONE TODO: check if the location has any Choices
            for(let choice of locationData.Choices) { // DONE TODO: loop over the location's Choices
                this.engine.addChoice(choice.Text, choice); // DONE TODO: use the Text of the choice
                // DONE TODO: add a useful second argument to addChoice so that the current code of handleChoice below works
            }
        } else {
            this.engine.addChoice("The end.")
        }
        if (locationData.Mechanic.includes("Play guitar") && this.engine.inventory.cash < 1000) {
            this.engine.addChoice("Play guitar",{Text:"Play guitar", Target: key})
        }
        if (locationData.Mechanic.includes("Purchase fishing rod") && this.engine.inventory.rod != true) {
            this.engine.addChoice("Purchase fishing rod ($40)", {Text: "Purchase fishing rod ($40)", Target: key})
        }
        if (locationData.Mechanic.includes("Purchase lantern") && this.engine.inventory.lantern != true) {
            this.engine.addChoice("Purchase lantern ($20)", {Text: "Purchase lantern ($20)", Target: key})
        }
        if (locationData.Mechanic.includes("Beckon")) {
            this.engine.addChoice("Beckon", {Text: "Beckon", Target: key})
        }
        if (locationData.Mechanic.includes("Perform guitar") && this.engine.inventory.cash < 1000) {
            this.engine.addChoice("Perform guitar", {Text: "Perform guitar", Target: key})
        }
        if (locationData.Mechanic.includes("Purchase coffee") && this.engine.purchased_coffee != true) {
            this.engine.addChoice("Purchase coffee ($5)", {Text: "Purchase coffee ($5)", Target: key})
        }
        if(locationData.Mechanic.includes("Message") && this.engine.light == true) {
            let messages = ["Your lantern light scares away a group of rats.", "The light from your lantern lets you see just how filthy these alleys are.", "Even with the light from your lantern, you feel uneasy.", "You're glad to have the light from your lantern.", "The light from your lantern is illuminating the dark."];
            let rand = Math.floor(Math.random() * 5);
            this.engine.show(messages[rand]);
        }
        if (locationData.Mechanic.includes("Grab key") && this.engine.light == true && this.engine.inventory.key != true) {
            this.engine.show("There's a key here amongst the trash!")
            this.engine.addChoice('Grab key', {Text: 'Grab key', Target: key})
        }
        this.engine.addChoice("Inventory", {Text: "Inventory", Target: key})
    }

    handleChoice(choice) {

        console.log(this.engine.storyData.Locations[choice.Target]);

        if(this.engine.storyData.Locations[choice.Target] && this.engine.storyData.Locations[choice.Target].Lock && this.engine.inventory.key != true) {
            this.engine.show("&gt; "+choice.Text);
            this.engine.show('The gate to the pier is locked. A note reads: "Closed until key is recovered from the alleyways." You head back towards the city.')
            this.engine.addChoice("Continue", {Text: "Continue", Target: "City Street"})
            return;
        }
        if(choice.Text === "Play guitar") {
            this.engine.show("&gt; "+choice.Text);
            if (this.engine.energy != true) {
                let random = Math.floor(Math.random() * 3 + 1)
                this.engine.inventory.cash += random
                this.engine.show(`You're too sleepy to perform at your best. Passerby donated $${random} into your open guitar case. You have $${this.engine.inventory.cash} total.`)
            }
            if (this.engine.energy === true) {
                let random = Math.floor(Math.random() * (10 - 5 + 1)) + 5
                this.engine.inventory.cash += random
                this.engine.show(`The coffee has given you the energy to perform at your best! Happy passerby donated $${random} into your open guitar case. You have $${this.engine.inventory.cash} total.`)
            }
                this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
            return;
        }
        if(choice.Text === "Beckon") {
                    this.engine.show("&gt; "+choice.Text);
                    if (this.engine.inventory.fish > 0) {
                        this.engine.inventory.kitten = true;
                        let name = prompt("Tempted by the fish, the kitten cautiously approaches you. It looks up at you expectantly. What will you name it?");
                        this.engine.inventory.name = name || "the kitty";
                        this.engine.show(`You scoop ${this.engine.inventory.name} into your arms. As you pet the tiny kitty, it begins to purr. You and ${this.engine.inventory.name} will have a great life together.`)                        
                        this.engine.gotoScene(End);
                        return;
                    } else {
                        this.engine.show('The kitten is frightened and scutters a few inches further away. The cat looks hungry. You wish you had a fish to feed it.')
                    }
                    this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
                    return;
        }
        if(choice.Text === "Purchase fishing rod ($40)") {
            this.engine.show("&gt; "+choice.Text);
            if (this.engine.inventory.cash >= 40) {
                this.engine.inventory.cash -= 40;
                this.engine.inventory.rod = true;
                this.engine.show(`You purchased a fishing rod. You can use it from your inventory in appropriate locations. You have $${this.engine.inventory.cash} left.`)
            } else {
                this.engine.show(`You do not have enough cash to purchase a fishing rod. You need $${40 - this.engine.inventory.cash} more.`)
            }
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
            return;
        }
        if(choice.Text === "Purchase lantern ($20)") {
            this.engine.show("&gt; "+choice.Text);
            if (this.engine.inventory.cash >= 20) {
                this.engine.inventory.cash -= 20;
                this.engine.inventory.lantern = true;
                this.engine.show(`You purchased a lantern. You can equip it from your inventory. You have $${this.engine.inventory.cash} left.`)
            } else {
                this.engine.show(`You do not have enough cash to purchase a lantern. You need $${20 - this.engine.inventory.cash} more.`)
            }
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
            return;
        }
        if(choice.Text === "Perform guitar") {
            this.engine.show("&gt; "+choice.Text);
            if (this.engine.energy != true) {
                let random = Math.floor(Math.random() * (8 - 5 + 1)) + 5
                this.engine.inventory.cash += random
                this.engine.show(`You take the cafe's stage and play a tune. Your drowsiness causes you to fumble a few notes. Audience members donate $${random} to your open guitar case. You have $${this.engine.inventory.cash} total.`)
            }
            if (this.engine.energy === true) {
                let random = Math.floor(Math.random() * (20 - 10 + 1)) + 10
                this.engine.inventory.cash += random
                this.engine.show(`This place serves excellent coffee!  It has given you the energy to perform flawlessly. Happy audience members donate $${random} into your open guitar case. Perfoming for strangers is surprisingly lucrative. You have $${this.engine.inventory.cash} total.`)
            }
                this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
            return;
        }
        if(choice.Text === "Purchase coffee ($5)") {
            this.engine.show("&gt; "+choice.Text);
            if (this.engine.inventory.cash >= 5) {
                this.engine.inventory.cash -= 5;
                this.engine.inventory.coffee = true;
                this.engine.purchased_coffee = true;
                this.engine.show(`You purchased a coffee. You can drink it from your inventory. You have $${this.engine.inventory.cash} left.`)
            } else {
                this.engine.show(`You do not have enough cash to purchase a coffee. You need $${5 - this.engine.inventory.cash} more.`)
            }
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target})
            return;
        }
        if (choice.Text === "Inventory") {
                this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
                this.engine.show('Your inventory consists of the following:');
                this.engine.show('-----')
                for (let key in this.engine.inventory) {
                    if (key === "cash") {
                        this.engine.show(`$${this.engine.inventory[key]}`);
                    } 
                    else if (key === "rod") {
                        this.engine.show('fishing rod');
                    } 
                    else if (key === "fish" && this.engine.inventory[key] > 0) {
                        if (this.engine.inventory[key] === 1) {
                            this.engine.show(`fish`)
                        } else {
                        this.engine.show(`fish x${this.engine.inventory[key]}`)
                        }
                    }
                    else if (key === "lantern" && this.engine.light == true) {
                        this.engine.show("lantern: equipped");
                    }
                    else if (this.engine.inventory[key] === true) {
                        this.engine.show(key);
                    }
                }
            this.engine.show('-----')
            if (this.engine.inventory.coffee === true) {
                this.engine.addChoice("Drink coffee", {Text: "Drink coffee", Target: choice.Target})
            }
            if (this.engine.inventory.rod === true && this.engine.storyData.Locations[choice.Target].Mechanic.includes("Go fishing") && this.engine.inventory.fish < 1000) {
                this.engine.addChoice("Go fishing", {Text: "Go fishing", Target: choice.Target})
            }
            if (this.engine.inventory.lantern === true && this.engine.light != true) { // Unequip lantern
                this.engine.addChoice("Equip lantern", {Text: "Equip lantern", Target: choice.Target})
            }
            if (this.engine.inventory.lantern === true && this.engine.light != false) { // Equip lantern
                this.engine.addChoice("Unequip lantern", {Text: "Unequip lantern", Target: choice.Target})
            }
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice.Text === "Drink coffee") {
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            this.engine.inventory.coffee = false;
            this.engine.energy = true;
            this.engine.show("You drank the coffee. You feel much more energized!");
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice.Text === "Go fishing") {
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            let rand = Math.floor(Math.random() * 10)
            if (rand < 3) {
                this.engine.show("You cast your line. Unfortunately, you did not catch a fish this time. Try again!")
            }
            else {
                this.engine.inventory.fish += 1;
                this.engine.show("You cast your line. You caught a fish!");
            }
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice.Text == "Equip lantern") {
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            this.engine.light = true;
            this.engine.show("You equipped the lantern! You will be able to see hidden items in the dark alleyways now.");
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice.Text == "Unequip lantern") {
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            this.engine.light = false;
            this.engine.show("You unequipped the lantern. You will be unable to see hidden items in the dark alleyways now.");
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice.Text == 'Grab key') {
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            this.engine.inventory.key = true;
            this.engine.show("You found the key to the pier's gate! It's a bit grimy.");
            this.engine.addChoice("Continue", {Text: "Continue", Target: choice.Target});
            return;
        }
        if(choice) {
            let decidedRoom = choice.Target
            if (Array.isArray(choice.Target)) {
                let randRoom = Math.floor(Math.random() * choice.Target.length);
                decidedRoom = choice.Target[randRoom]; 
            }
            this.engine.show("&gt; "+choice.Text); // Prints the greater than symbol and choice name
            this.engine.gotoScene(Location, decidedRoom); // Handles scene transitions. Changed. Used to be choice.Target for second arg
        } else {
            this.engine.gotoScene(End);
        }
    } 
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');



