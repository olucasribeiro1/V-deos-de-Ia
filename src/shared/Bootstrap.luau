--!strict
-- Bootstrap em duas fases: init() em todos os modulos, depois start() em todos.
-- init nao pode depender de outros modulos estarem iniciados; start pode.

local Types = require(script.Parent.Types)

local Bootstrap = {}

local function collect(folder: Instance): { [string]: Types.Lifecycle }
	local modules: { [string]: Types.Lifecycle } = {}
	for _, child in folder:GetChildren() do
		if child:IsA("ModuleScript") then
			local ok, result = pcall(require, child)
			if not ok then
				error(string.format("falha ao carregar %s: %s", child:GetFullName(), tostring(result)))
			end
			modules[child.Name] = result :: Types.Lifecycle
		end
	end
	return modules
end

local function runPhase(modules: { [string]: Types.Lifecycle }, phase: "init" | "start")
	-- Ordem alfabetica para ser deterministica.
	local names = {}
	for name in modules do
		table.insert(names, name)
	end
	table.sort(names)
	for _, name in names do
		local fn = modules[name][phase]
		if fn then
			local ok, err = pcall(fn)
			if not ok then
				error(string.format("%s.%s falhou: %s", name, phase, tostring(err)))
			end
		end
	end
end

function Bootstrap.run(folder: Instance)
	local modules = collect(folder)
	runPhase(modules, "init")
	runPhase(modules, "start")
end

return Bootstrap
