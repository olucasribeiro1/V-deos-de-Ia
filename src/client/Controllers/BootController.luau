--!strict
-- Controller de exemplo: confirma que as duas fases rodam. Pode ser removido na Etapa 1.

local BootController = {}

local initialized = false

function BootController.init()
	initialized = true
end

function BootController.start()
	assert(initialized, "start antes de init")
end

return BootController
