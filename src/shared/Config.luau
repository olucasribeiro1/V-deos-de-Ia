--!strict
-- Constantes globais do jogo. Valores de balanceamento e regras ficam aqui.

local Config = {}

Config.GameName = "VERTICE"
Config.LogPrefix = "[" .. Config.GameName .. "]"

Config.Match = {
	MinPlayers = 2,
	MaxPerTeam = 12,
	VoteSeconds = 20,
	BriefingSeconds = 7,
	LiveSeconds = 15 * 60,
	ResultsSeconds = 35,
}

-- XP necessario para passar do nivel L para L + 1 (bate com os prints: 3 -> 1040, 6 -> 2450).
function Config.xpForLevel(level: number): number
	return 30 * level * level + 200 * level + 170
end

return table.freeze(Config)
