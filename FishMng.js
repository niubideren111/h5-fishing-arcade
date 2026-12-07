/**
 * Fish管理类
 */

const RebornCD = 2

var FFish = require("FFish")
var FBullet = require("FBullet")

cc.Class({
    extends: cc.Component,

    properties: {
        _cannonOrigin: [],
        _myBullets: 0,
        _fishPool: [],
        _bulletPool: [],
        _bossFish: [],
        _aliveFishes: [],
    },

    ctor() {
        this.init()
    },

    init() {
        // 路径翻转坐标（性能优化）
        if (!BYPathConfig[0] ) {
            BYPathConfig[0] = true
            for (let i = 1; i < BYPathConfig.length; i++) {
                const cfg = BYPathConfig[i]
                cfg.pathFlip = []
                cfg.pathHead = newclone(cfg.path[0])
                cfg.pathFlipHead = cc.v2(CC_DESIGN_RESOLUTION.width - cfg.pathHead.x, CC_DESIGN_RESOLUTION.height - cfg.pathHead.y)
                for (let j = 0; j < cfg.path.length; j++) {
                    const p = cfg.path[j]
                    p.x = p.x - cfg.pathHead.x
                    p.y = p.y - cfg.pathHead.y
                    cfg.pathFlip[j] = cc.v2(-p.x, -p.y)
                }
            }
        }
    
        // 炮台偏移
        this._cannonOrigin = []
        // 子弹计数
        this._myBullets = 0
        // 鱼池
        this._fishPool = []
        // 子弹池
        this._bulletPool = []
        // boss池
        this._bossFish = []
    
        // 需要进行碰撞检测的鱼(活跃的)
        this._aliveFishes = []
    },

    start () {

    },

    update (dt) {

    },
    
    ////////////////////////////////////////-
    // 炮台偏移
    setCannonOrigin(idx, pos) {
        this._cannonOrigin[idx] = pos
    },

    getCannonOrigin(idx) {
        if (this._cannonOrigin[idx] ) {
            return cc.v2(this._cannonOrigin[idx].x, this._cannonOrigin[idx].y)
        }
        return cc.v2(0, 0)
    },

    ////////////////////////////////////////-
    // 子弹计数
    getMyBullets() {
        return this._myBullets
    },

    addMyBullet(uid) {
        this._myBullets = this._myBullets + 1
    },

    removeMyBullet(uid) {
        this._myBullets = this._myBullets - 1
        if (this._myBullets < 0 ) {
            this._myBullets = 0
        }
    },

    ////////////////////////////////////////-
    // 鱼池
    createFish(pond, data, isEnter, index) {
        var key, fish = data.fish_id
        if (!isEmpty(this._fishPool[key]) && this._fishPool[key][0].getState(FishState.idle) ) {
            fish = this._fishPool[key][0]
            this._fishPool[key].shift()
            fish.reborn(data)
        } else {
            fish = new FFish()
            fish.init(pond, data, isEnter, index)
        }
        if (fish.isBoss() ) {
            this.addBossFish(fish.fish_uid)
        }
        this.addAliveFish(fish)
        return fish
    },

    removeFish(fish) {
        if (fish.isBoss() ) {
            this.removeBossFish(fish.fish_uid)
        }
        this.removeAliveFish(fish)
        var key = fish.fish_id
        if (!this._fishPool[key] ) {
            this._fishPool[key] = [fish]
        } else {
            // if (this._fishPool[key].length > 3 ) {
            //     fish.purge()
            // } else {
                this._fishPool[key].push(fish)
            // }
        }
    },

    ////////////////////////////////////////-
    // 子弹池
    createBullet(pond, container, actor, data) {
        var bullet
        var skinId = data.skin
        if ((!skinId) || skinId <= 0 ) {
            skinId = BYCannonConfig[data.cannon_id].bycannon_id
        }
        data.showSkinId = skinId
        skinId = skinId

        if (!isEmpty(this._bulletPool[skinId])) {
            bullet = this._bulletPool[skinId][0]
            if (!bullet.__rebornTime__ || bullet.__rebornTime__ < Game.timer.getCurTimeStamp() ) {
                bullet.reborn(data)
                this._bulletPool[skinId].shift()
            } else {
                bullet = new FBullet()
                bullet.init(pond, container, actor, data)
            }
        } else {
            bullet = new FBullet()
            bullet.init(pond, container, actor, data)
        }
        if (bullet.isMySelf() ) {
            this.addMyBullet()
        }
        return bullet
    },

    removeBullet(bullet) {
        if (bullet.isMySelf() ) {
            this.removeMyBullet()
        }

        bullet.__rebornTime__ = Game.timer.getCurTimeStamp() + RebornCD
        var skinId = bullet.showSkinId
        this._bulletPool[skinId] = this._bulletPool[skinId] || []
        this._bulletPool[skinId].push(bullet)
    },

    ////////////////////////////////////////-
    // 活跃鱼
    getAliveFishs() {
        return this._aliveFishes
    },

    addAliveFish(fish) {
        fish.__dead__ = false
        for (let i = 0; i < this._aliveFishes.length; i++) {
            const tmpFish = this._aliveFishes[i]
            if (tmpFish.getTimesArea() > fish.getTimesArea() ) {
                this._aliveFishes.insert(i, fish)
                return
            }
        }
        this._aliveFishes.push(fish)
    },

    removeAliveFish(fish) {
        if (fish.__dead__ ) { return }

        for (let i = 0; i < this._aliveFishes.length; i++) {
            const tmp = this._aliveFishes[i]
            if (tmp.fish_uid == fish.fish_uid ) {
                fish.__dead__ = true
                this._aliveFishes.remove(i)
                break
            }
        }
    },

    ////////////////////////////////////////-
    // Boss池
    getBossFishCount() {
        return sizeOf(this._bossFish)
    },

    addBossFish(uid) {
        this._bossFish[uid] = true
        playMusic(Sound_fishConfig["BGM>boss"].file, true)
    },

    removeBossFish(uid) {
        this._bossFish[uid] = null
        if (this.getBossFishCount() == 0 ) {
            var idx = Game.fishDB.getBgmIdx()
            var bgm = string2format(Sound_fishConfig["BGM>normal"].file, idx)
            playMusic(bgm, true)
        }
    },

    ////////////////////////////////////////-
    // 清空
    clear() {
        this._cannonOrigin = []
        this._myBullets = 0
        this._fishPool = []
        this._bulletPool = []
        this._bossFish = []
        this._aliveFishes = []
    },

});
