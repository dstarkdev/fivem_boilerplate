local QBCore = exports['qb-core']:GetCoreObject()

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
end)

RegisterNuiCallback('notify', function(data, cb)
    exports["okokNotify"]:Alert(data.titel or "Schlüsseldienst", data.message, data.time or 5000, data.type)

    cb({success = true})
end)