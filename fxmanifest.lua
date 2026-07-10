fx_version 'bodacious'
game 'gta5'

name 'gp_boilerPlate'
description 'Boilerplate to create a ressource for FiveM with modern Web-Stack'

version '1.0.0'

author 'gpScript / Gamingpions <mail@gpscripts.dev>'
lua54 'yes'

ui_page 'web/dist/index.html'

shared_scripts {
  '@qb-core/shared/locale.lua',
  'utils/*.lua',
  'config.lua',
}

client_scripts {
  'client/*.lua',
}

server_scripts {
  '@oxmysql/lib/MySQL.lua',
  'server/**/*.lua',
}

files {
  'web/dist/index.html',
  'web/dist/assets/*.css',
  'web/dist/assets/*.js',
  'web/dist/assets/*.png',
  'web/dist/assets/*.mp3',
}

escrow_ignore {
  'config.lua',
}
