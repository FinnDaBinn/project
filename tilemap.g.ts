// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level 1":
            case "level1":return tiles.createTilemap(hex`1000100007070707070707070707070707070707070202020404020206060202030202070702120d0d0d0d0d0d0d0d0d0e11020707020c0f0f0f0f0f0f0f0f0f0f10040707040c0f0f0f0f0f0f0f0f0f0f0b020707020c0f0f0f0f0f0f0f0f0f0f0b020707030c0f0f0f0f0f0f0f0f0f0f0b060707020c0f0f0f0f0f0f0f0f0f0f0b060707020c0f0f0f0f0f0f0f0f0f0f0b060707030c0f0f0f0f0f0f0f0f0f0f0b040707020c0f0f0f0f0f0f0f0f0f0f0b030707040c0f0f0f0f0f0f0f0f0f0f0b020707020c0f0f0f0f0f0f0f0f0f0f0b06070706080a0a0a0a0a0a0a0a0a0a0902070706020206030201010402020602050707070707070702010102070707070707`, img`
. . . . . . . . . . . . . . . . 
. 2 2 2 2 2 2 2 2 2 2 2 2 2 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . 2 . 
. 2 2 2 2 2 2 . . 2 2 2 2 2 2 . 
. . . . . . 2 . . 2 . . . . . . 
`, [myTiles.transparency16,sprites.dungeon.stairNorth,sprites.dungeon.floorLight0,sprites.dungeon.floorLight1,sprites.dungeon.floorLightMoss,sprites.dungeon.floorLight3,sprites.dungeon.floorLight4,myTiles.tile1,sprites.dungeon.darkGroundSouthWest0,sprites.dungeon.darkGroundSouthEast0,sprites.dungeon.darkGroundSouth,sprites.dungeon.darkGroundEast,sprites.dungeon.darkGroundWest,sprites.dungeon.darkGroundNorth,myTiles.tile2,sprites.dungeon.darkGroundCenter,myTiles.tile4,myTiles.tile5,sprites.dungeon.darkGroundNorthWest0], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile3":
            case "tile5":return tile5;
            case "myTile0":
            case "tile2":return tile2;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
