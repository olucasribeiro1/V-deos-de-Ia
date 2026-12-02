--!strict
-- Sistema de exemplo: confirma que as duas fases rodam. Pode ser removido na Etapa 1.

local BootSystem = {}

local initialized = false

function BootSystem.init()
	initialized = true
end

function BootSystem.start()
	assert(initialized, "start antes de init")
end

return BootSystem
