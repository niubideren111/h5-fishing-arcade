//[[ proto_80_by.hrl ]]//

slg_cmd.fish = {
	["enter"]     		: [80000, "s2c_by_enter"],						// 进入
	["leave"]     		: [80001, "s2c_leave_by"],						// 离开
	["shoot"]     		: [80002, "s2c_by_shoot"],						// 射击
	["chgCannon"]     	: [80003, "s2c_by_change_cannon"],				// 换炮
	["hit"]     		: [80004, "s2c_by_shoot_fish"],					// 打中鱼
	["skill"]     		: [80005, "s2c_by_use_skill"],					// 使用技能
	["chgRoom"]     	: [80006, "s2c_by_change_room"],				// 换桌
	["updPlayer"]     	: [80007, "s2c_by_player_info"],				// 玩家信息变更
	["chgSkin"]     	: [80008, "s2c_by_change_skin"],				// 切换皮肤

	["bbsLeave"]     	: [80101, "s2c_by_bc_player_enter_left"],		// 广播玩家进出
	["bbsShort"]     	: [80102, "s2c_by_bc_player_shoot"],			// 广播玩家射击
	["bbsUpdCannon"]	: [80103, "s2c_by_bc_player_change_cannon"],	// 广播玩家改变炮台
	["bbsHit"]     		: [80104, "s2c_by_bc_player_shoot_fish"],		// 广播玩家射中鱼
	["bbsUpdRoom"]     	: [80105, "s2c_by_bc_room_data"],				// 广播房间数据
	["bbsFish"]     	: [80106, "s2c_by_bc_fish_make"],				// 广播鱼生成
	["bbsTide"]     	: [80108, "s2c_by_bc_fish_tide"],				// 广播进入鱼潮
	["debug"]     		: [80109, "s2c_by_shoot_info"],					// 广播渔场Debug信息

	["cannonLv"]     	: [80110, "s2c_by_cannon_lv"],					// 已解锁炮台等级
	["upgCannon"]     	: [80111, "s2c_by_cannon_lv_up"],				// 升级炮台
	["drawInfo"]     	: [80112, "s2c_by_draw_info"],					// 捕鱼抽奖
	["draw"]     		: [80113, "s2c_by_draw_do"],					// 奖池捕鱼

	["taskStart"]     	: [80114, "s2c_reward_start"],					// 悬赏任务开始
	["taskUpdate"]     	: [80115, "s2c_by_reward"],						// 悬赏任务数据
	["taskFinish"]     	: [80116, "s2c_reward_result"],					// 悬赏任务结算

	["bugleStart"]     	: [80131, "s2c_bugle_start"],					// 悬赏任务开始
	["bugleFinish"]     : [80132, "s2c_bugle_result"],					// 悬赏任务结算
	
	["changeSkin"]      : [80133, "s2c_buy_skin_info"],                 //激光炮台皮肤

	["suitExchange"]    : [80134, "s2c_by_exchange"],                 	//花色兑换
	["itemUpdate"]      : [80135, "s2c_by_item_change"],                //道具更新

}

////////////////////////////////////////////////////////-

slg_protocol["proto_by_tool_info"] = {
[1] : {name : "id", type : "", unit : 1},
[2] : {name : "num", type : "", unit : 1},
[3] : {name : "cnum", type : "", unit : 1},
}

slg_protocol["proto_by_player"] = {
[1] : {name : "player_id", type : "", unit : 1},
[2] : {name : "facelook", type : "", unit : 1},
[3] : {name : "vip", type : "", unit : 1},
[4] : {name : "name", type : "", unit : 1},
[5] : {name : "gold", type : "", unit : 1},
[6] : {name : "coin", type : "", unit : 1},
[7] : {name : "pos", type : "", unit : 1},
[8] : {name : "cannon_id", type : "", unit : 1},
[9] : {name : "lottery", type : "", unit : 1},
[10] : {name : "cannon_lv", type : "", unit : 1},
[11] : {name : "lv", type : "", unit : 1},
[12] : {name : "is_month_card_player", type : "", unit : 1},
[13] : {name : "skin", type : "", unit : 1},
[14] : {name : "lock", type : "", unit : 1},
[15] : {name : "frency", type : "", unit : 1},
[16] : {name : "in_time", type : "", unit : 1},
[17] : {name : "coinctlid", type : "", unit : 1},
[18] : {name : "coin_change", type : "", unit : 1},
}

slg_protocol["proto_by_fish"] = {
[1] : {name : "fish_uid", type : "", unit : 1},
[2] : {name : "fish_id", type : "", unit : 1},
[3] : {name : "times", type : "", unit : 1},
[4] : {name : "time_stamp", type : "", unit : 1},
[5] : {name : "path_id", type : "", unit : 1},
[6] : {name : "cold_history", type : "", unit : 2},
}

slg_protocol["proto_by_shoot"] = {
[1] : {name : "shoot_uid", type : "", unit : 1},
[2] : {name : "cannon_id", type : "", unit : 1},
[3] : {name : "fish_uid", type : "", unit : 1},
[4] : {name : "player_id", type : "", unit : 1},
[5] : {name : "pos", type : "", unit : 1},
[6] : {name : "time_stamp", type : "", unit : 1},
[7] : {name : "pos_x", type : "", unit : 1},
[8] : {name : "pos_y", type : "", unit : 1},
[9] : {name : "direct", type : "", unit : 1},
[10] : {name : "angle", type : "", unit : 1},
[11] : {name : "tan", type : "", unit : 1},
[12] : {name : "pospx", type : "", unit : 1},
[13] : {name : "pospy", type : "", unit : 1},
[14] : {name : "pos2x", type : "", unit : 1},
[15] : {name : "pos2y", type : "", unit : 1},
}

slg_protocol["proto_by_res"] = {
[1] : {name : "gtid", type : "", unit : 1},
[2] : {name : "num", type : "", unit : 1},
}

slg_protocol["proto_fish_res_list"] = {
[1] : {name : "fish_uid", type : "", unit : 1},
[2] : {name : "res_list", type : "proto_by_res", unit : 2},
}

slg_protocol["proto_reward_fish"] = {
[1] : {name : "fishid", type : "", unit : 1},
[2] : {name : "need", type : "", unit : 1},
[3] : {name : "num", type : "", unit : 1},
}

slg_protocol["proto_reward_res"] = {
[1] : {name : "pid", type : "", unit : 1},
[2] : {name : "rank", type : "", unit : 1},
[3] : {name : "kill_list", type : "proto_reward_fish", unit : 2},
}

slg_protocol["s2c_reward_start"] = {
[1] : {name : "ret_code", type : "", unit : 1},
}

slg_protocol["s2c_by_reward"] = {
[1] : {name : "expire", type : "", unit : 1},
[2] : {name : "reward_list", type : "proto_reward_res", unit : 2},
}

slg_protocol["s2c_reward_result"] = {
[1] : {name : "pid", type : "", unit : 1},
[2] : {name : "itemid", type : "", unit : 1},
[3] : {name : "num", type : "", unit : 1},
}

slg_protocol["c2s_by_enter"] = {
[1] : {name : "room_type", type : "", unit : 1},
}

slg_protocol["s2c_by_enter"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "room_type", type : "", unit : 1},
}

slg_protocol["c2s_leave_by"] = {
[1] : {name : "player_id", type : "", unit : 1},
[2] : {name : "op", type : "", unit : 1},
}

slg_protocol["s2c_leave_by"] = {
[1] : {name : "ret_code", type : "", unit : 1},
}

slg_protocol["c2s_by_shoot"] = {
[1] : {name : "type", type : "", unit : 1},
[2] : {name : "cannon_id", type : "", unit : 1},
[3] : {name : "fish_uid", type : "", unit : 1},
[4] : {name : "shoot_uid", type : "", unit : 1},
[5] : {name : "pos_x", type : "", unit : 1},
[6] : {name : "pos_y", type : "", unit : 1},
[7] : {name : "direct", type : "", unit : 1},
[8] : {name : "angle", type : "", unit : 1},
[9] : {name : "tan", type : "", unit : 1},
[10] : {name : "pospx", type : "", unit : 1},
[11] : {name : "pospy", type : "", unit : 1},
[12] : {name : "pos2x", type : "", unit : 1},
[13] : {name : "pos2y", type : "", unit : 1},
}

slg_protocol["s2c_by_shoot"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "type", type : "", unit : 1},
[3] : {name : "cannon_id", type : "", unit : 1},
[4] : {name : "fish_uid", type : "", unit : 1},
[5] : {name : "shoot_uid", type : "", unit : 1},
[6] : {name : "pos_x", type : "", unit : 1},
[7] : {name : "pos_y", type : "", unit : 1},
[8] : {name : "direct", type : "", unit : 1},
[9] : {name : "angle", type : "", unit : 1},
[10] : {name : "tan", type : "", unit : 1},
[11] : {name : "pospx", type : "", unit : 1},
[12] : {name : "pospy", type : "", unit : 1},
[13] : {name : "pos2x", type : "", unit : 1},
[14] : {name : "pos2y", type : "", unit : 1},
}

slg_protocol["c2s_by_change_cannon"] = {
[1] : {name : "cannon_id", type : "", unit : 1},
}

slg_protocol["s2c_by_change_cannon"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "cannon_id", type : "", unit : 1},
}

slg_protocol["c2s_by_shoot_fish"] = {
[1] : {name : "shoot_uid", type : "", unit : 1},
[2] : {name : "fish_uid_list", type : "", unit : 2},
}

slg_protocol["s2c_by_shoot_fish"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "shoot_uid", type : "", unit : 1},
[3] : {name : "fish_uid_list", type : "", unit : 2},
}

slg_protocol["c2s_by_use_skill"] = {
[1] : {name : "skill_id", type : "", unit : 1},
}

slg_protocol["s2c_by_use_skill"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "player_id", type : "", unit : 1},
[3] : {name : "skill_id", type : "", unit : 1},
[4] : {name : "fish_id", type : "", unit : 1},
[5] : {name : "is_first", type : "", unit : 1},
}

slg_protocol["c2s_by_change_room"] = {
[1] : {name : "room_type", type : "", unit : 1},
}

slg_protocol["s2c_by_change_room"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "room_type", type : "", unit : 1},
}

slg_protocol["s2c_by_player_info"] = {
[1] : {name : "by_player", type : "proto_by_player", unit : 1},
}

slg_protocol["c2s_by_change_skin"] = {
[1] : {name : "skin", type : "", unit : 1},
}

slg_protocol["s2c_by_change_skin"] = {
[1] : {name : "code", type : "", unit : 1},
[2] : {name : "skin", type : "", unit : 1},
}

slg_protocol["s2c_by_bc_player_enter_left"] = {
[1] : {name : "type", type : "", unit : 1},
[2] : {name : "by_player", type : "proto_by_player", unit : 1},
}

slg_protocol["s2c_by_bc_player_shoot"] = {
[1] : {name : "shoot", type : "proto_by_shoot", unit : 1},
[2] : {name : "coin", type : "", unit : 1},
}

slg_protocol["s2c_by_bc_player_change_cannon"] = {
[1] : {name : "player_id", type : "", unit : 1},
[2] : {name : "cannon_id", type : "", unit : 1},
}

slg_protocol["s2c_by_bc_player_shoot_fish"] = {
[1] : {name : "player_id", type : "", unit : 1},
[2] : {name : "shoot_uid", type : "", unit : 1},
[3] : {name : "fish_state_list", type : "", unit : 2},
[4] : {name : "fish_res_list", type : "proto_fish_res_list", unit : 2},
[5] : {name : "card_type", type : "", unit : 1},
[6] : {name : "cards_list", type : "", unit : 2},
}

slg_protocol["s2c_by_bc_room_data"] = {
[1] : {name : "room_type", type : "", unit : 1},
[2] : {name : "time_stamp", type : "", unit : 1},
[3] : {name : "now_bg_id", type : "", unit : 1},
[4] : {name : "by_players", type : "proto_by_player", unit : 2},
[5] : {name : "fish_list", type : "proto_by_fish", unit : 2},
[6] : {name : "shoot_list", type : "proto_by_shoot", unit : 2},
[7] : {name : "poker_drop", type : "", unit : 1},
[8] : {name : "tool_info", type : "proto_by_tool_info", unit : 2},
}

slg_protocol["s2c_by_bc_fish_make"] = {
[1] : {name : "fish", type : "proto_by_fish", unit : 2},
}

slg_protocol["s2c_by_bc_fish_tide"] = {
[1] : {name : "now_bg_id", type : "", unit : 1},
[2] : {name : "time_stamp", type : "", unit : 1},
}

slg_protocol["proto_by_debug_info"] = {
[1] : {name : "key", type : "", unit : 1},
[2] : {name : "val", type : "", unit : 1},
}

slg_protocol["s2c_by_shoot_info"] = {
[1] : {name : "data", type : "proto_by_debug_info", unit : 2},
}

slg_protocol["c2s_by_cannon_lv"] = {
}

slg_protocol["s2c_by_cannon_lv"] = {
[1] : {name : "lv", type : "", unit : 1},
}

slg_protocol["proto_by_cannon_lv_reward"] = {
[1] : {name : "id", type : "", unit : 1},
[2] : {name : "val", type : "", unit : 1},
}

slg_protocol["c2s_by_cannon_lv_up"] = {
[1] : {name : "protect", type : "", unit : 1},
}

slg_protocol["s2c_by_cannon_lv_up"] = {
[1] : {name : "code", type : "", unit : 1},
[2] : {name : "result", type : "", unit : 1},
[3] : {name : "lv", type : "", unit : 1},
[4] : {name : "reward", type : "proto_by_cannon_lv_reward", unit : 2},
}

slg_protocol["c2s_by_draw_info"] = {
[1] : {name : "id", type : "", unit : 1},
}

slg_protocol["s2c_by_draw_info"] = {
[1] : {name : "coin", type : "", unit : 1},
[2] : {name : "fish", type : "", unit : 1},
}

slg_protocol["proto_by_draw_item"] = {
[1] : {name : "id", type : "", unit : 1},
[2] : {name : "num", type : "", unit : 1},
}

slg_protocol["c2s_by_draw_do"] = {
[1] : {name : "type", type : "", unit : 1},
}

slg_protocol["s2c_by_draw_do"] = {
[1] : {name : "code", type : "", unit : 1},
[2] : {name : "player_id", type : "", unit : 1},
[3] : {name : "coin", type : "", unit : 1},
[4] : {name : "fish", type : "", unit : 1},
[5] : {name : "reward", type : "proto_by_draw_item", unit : 2},
}

slg_protocol["s2c_bugle_start"] = {
[1] : {name : "expire", type : "", unit : 1},
[2] : {name : "create", type : "", unit : 1},
}

slg_protocol["s2c_bugle_result"] = {
[1] : {name : "player_id", type : "", unit : 1},
}

slg_protocol["proto_buy_skin_info"] = {
[1] : {name : "skin_id", type : "", unit : 1},
[2] : {name : "valid_day", type : "", unit : 1},
}

slg_protocol["s2c_buy_skin_info"] = {
[1] : {name : "data", type : "proto_buy_skin_info", unit : 2},	
}

slg_protocol["c2s_by_exchange"] = {
[1] : {name : "item_id", type : "", unit : 1},
}

slg_protocol["proto_by_item_info"] = {
[1] : {name : "id", type : "", unit : 1},
[2] : {name : "num", type : "", unit : 1},
}

slg_protocol["s2c_by_exchange"] = {
[1] : {name : "ret_code", type : "", unit : 1},
[2] : {name : "item_info", type : "proto_by_item_info", unit : 2},
}

slg_protocol["s2c_by_item_change"] = {
[1] : {name : "tool_info", type : "proto_by_tool_info", unit : 2},
}