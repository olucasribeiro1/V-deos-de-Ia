--!strict
-- Tipos compartilhados entre servidor e cliente.

-- Todo modulo em Systems/ e Controllers/ segue este contrato de bootstrap.
export type Lifecycle = {
	init: (() -> ())?,
	start: (() -> ())?,
}

return {}
