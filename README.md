# Tebak Plat Nusantara

A small browser game about Indonesian license plates. You see a plate, you guess which region it comes from. Every answer gets a silly local comment.

The look is borrowed from the back of an Indonesian truck: painted wooden planks, a hanging plate, and green road signs for the answers. Behind it is the landscape every Indonesian child has drawn at school: two mountains, a sun, rice fields, and a road.

## Play

Play online: https://arkankalevi.github.io/tebak-plat-nusantara/

To run it locally, open `index.html` in a browser. There is nothing to install or build.

Click a sign to answer, or press 1 to 4. The button at the top turns the music on and off.

## Tests

```bash
node --test
```

This checks that every plate entry is complete and that no code or region appears twice.

## How it works

The first letters on an Indonesian plate show where the vehicle is registered. `B` is Jakarta and its surroundings, `AB` is Yogyakarta, `DK` is Bali. The game picks a code, makes up the rest of the plate, and offers four regions to choose from.

| File | Contents |
|---|---|
| `index.html` | Page structure |
| `style.css` | Truck theme |
| `data.js` | Plate codes, regions, comments |
| `game.js` | Questions, answers, score |
| `musik.js` | Gamelan-style music, generated in the browser |
| `latar.svg` | Background scenery |
| `tests/` | Checks for the plate data |

## Built one day at a time

This is a January 2027 side project. It started with 10 plate codes and gets one small feature a day. The plan is in [ROADMAP.md](ROADMAP.md) (in Indonesian).

## Data source

Region codes follow Indonesian National Police Regulation No. 7 of 2021 (Perpol 7/2021). Plate numbers shown in the game are randomly generated.
