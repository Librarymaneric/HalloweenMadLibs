function makeMadLibs() {

    //getting all the elements of the story from user input
    const scary1 = document.getElementById('1-scary').value;
    const adj2 = document.getElementById('2-adjective').value;
    const num3 = document.getElementById('3-number').value;
    const verb4 = document.getElementById('4-verb').value;
    const person5 = document.getElementById('5-person').value;
    const food6 = document.getElementById('6-food').value;
    const adj7 = document.getElementById('7-adjective').value;
    const monster8 = document.getElementById('8-monster').value;
    const animal9 = document.getElementById('9-animal').value;
    const thing10 = document.getElementById('10-thing').value;
    const thing11 = document.getElementById('11-thing').value;
    const color12 = document.getElementById('12-color').value;
    const verb13 = document.getElementById('13-verb').value;
    const verb14 = document.getElementById('14-verb').value;
    const clothing15 = document.getElementById('15-clothing').value;
    const num16 = document.getElementById('16-number').value;
    const thing17 = document.getElementById('17-thing').value;

    //getting the sections so they can be be hidden and changed
    const madLibWords = document.getElementById('input-words');
    const story = document.getElementById('story');
    const storyText = document.getElementById('story-text');

    //check for completion and numbers
    if ( !scary1 || !adj2 || !num3 || !verb4 || !person5 || !food6 || !adj7 || !monster8 || !animal9 || !thing10 || !thing11 || !color12 || !verb13 || !verb14 || !clothing15 || !num16 || !thing17) {
        alert('Please fill in ALL of the blanks!');
        return;
    }

    //convert to numbers
    const num3a = parseFloat(num3);
    const num16a= parseFloat(num16);

    if (isNaN(num3a) || isNaN(num16a)) {
        alert('The number fields must contain a numeric number');
        return;
    }

    const sum = num3a + num16a;

    //helper funstion to use span
    const s = (word) => `<span class="inserted-word">${word}</span>`;

    //This is the story 
    const madLib = "I was worried my Halloween was off to a bad start when a black " + s(animal9) + " crossed my path, but it turned out ok. My best friend, " + s(person5) + " and I went trick-or-treating the minute it started getting dark. I dressed as a " + s(adj7) + " " + s(scary1) + " and my friend was a " + s(adj2) + " " + s(thing10) + ". The first few houses gave out their traditional " + s(food6) + " instead of candy. Can you believe that?  This year we threw " + s(thing11) + " at their houses to teach them a lesson.  We better get candy next year.  The next house on the block had " + s(color12) + " lights that would " + s(verb13) + " when you got near.  It was cool, but it was too scary for " + s(person5) + " and they " + s(verb14) + " in their " + s(clothing15) + "! Anyways, those houses gave us " + s(num16) + " full sized candy " + s(thing17) + "! When we reached the end of the block, my friend dared me to ring the doorbell on the spooky house at the top of the hill. I tip-toed to the door and just when I was going to push the button (a) " + s(monster8) + " answered the door. I screamed and tried to " + s(verb4) + " until I realized it was just a mask. The old lady behind the mask gave me " + s(num3) + " candy bars since she didn't have many visitors! I scored " + s(sum) + " pieces of candy from just that block!"

    storyText.innerHTML = madLib;

    madLibWords.classList.add('hidden');
    story.classList.remove('hidden');

}

function resetForm() {
    // ckear fields


    document.getElementById('1-scary').value = '';
    document.getElementById('2-adjective').value = '';
    document.getElementById('3-number').value = '';
    document.getElementById('4-verb').value = '';
    document.getElementById('5-person').value = '';
    document.getElementById('6-food').value = '';
    document.getElementById('7-adjective').value = '';
    document.getElementById('8-monster').value = '';
    document.getElementById('9-animal').value = '';
    document.getElementById('10-thing').value = '';
    document.getElementById('11-thing').value = '';
    document.getElementById('12-color').value = '';
    document.getElementById('13-verb').value = '';
    document.getElementById('14-verb').value = '';
    document.getElementById('15-clothing').value = '';
    document.getElementById('16-number').value = '';
    document.getElementById('17-thing').value = '';

    // 2. Toggle visibility back
    document.getElementById('story').classList.add('hidden');
    document.getElementById('input-words').classList.remove('hidden');
}