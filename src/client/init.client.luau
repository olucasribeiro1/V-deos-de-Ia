--!strict
-- Unico LocalScript de entrada do cliente.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Bootstrap = require(Shared:WaitForChild("Bootstrap"))
local Config = require(Shared:WaitForChild("Config"))

Bootstrap.run(script:WaitForChild("Controllers"))
print(Config.LogPrefix .. " client boot ok")
