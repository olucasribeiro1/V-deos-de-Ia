--!strict
-- Unico Script de entrada do servidor.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Bootstrap = require(Shared:WaitForChild("Bootstrap"))
local Config = require(Shared:WaitForChild("Config"))

Bootstrap.run(script:WaitForChild("Systems"))
print(Config.LogPrefix .. " server boot ok")
