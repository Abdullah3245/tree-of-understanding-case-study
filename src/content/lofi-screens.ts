// Generated from the team's clickable lo-fi prototype (Tree_of_understanding/docs/lofi-prototype.html).
// Each screen is the original 640x400 wireframe SVG; hotspots are percentages of that frame.
export interface LofiHotspot { to: string; label: string; left: number; top: number; width: number; height: number }
export interface LofiScreen { id: string; label: string; svg: string; hotspots: LofiHotspot[] }

export const LOFI_SCREENS: LofiScreen[] = [
  {
    "id": "workspace",
    "label": "Workspace",
    "svg": "<g aria-hidden=\"true\"><path d=\"M0 54L640 54\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.4\" /><rect x=\"16\" y=\"13\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"491\" y=\"15\" width=\"85\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"588\" y=\"15\" width=\"34\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"65\" y=\"117\" width=\"158\" height=\"184\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M144 176L144 186L117 186L117 201M113 194L117 201L121 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M144 176L144 186L171 186L171 201M167 194L171 201L175 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"122\" y=\"155\" width=\"44\" height=\"21\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"97\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"151\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"241\" y=\"117\" width=\"158\" height=\"184\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M320 176L320 186L293 186L293 201M289 194L293 201L297 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M320 176L320 186L347 186L347 201M343 194L347 201L351 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"298\" y=\"155\" width=\"44\" height=\"21\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"273\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"327\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"417\" y=\"117\" width=\"158\" height=\"184\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M496 176L496 186L469 186L469 201M465 194L469 201L473 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M496 176L496 186L523 186L523 201M519 194L523 201L527 194\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"474\" y=\"155\" width=\"44\" height=\"21\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"449\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"503\" y=\"201\" width=\"40\" height=\"20\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /></g><g><rect x=\"172\" y=\"254\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M180 268L196 268M189 272L196 268L189 264\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g>",
    "hotspots": [
      {
        "to": "map",
        "label": "Open subject",
        "left": 26.09,
        "top": 62.25,
        "width": 6.56,
        "height": 9.5
      }
    ]
  },
  {
    "id": "map",
    "label": "Concept map",
    "svg": "<g aria-hidden=\"true\"><path d=\"M0 54L640 54\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.4\" /><rect x=\"491\" y=\"15\" width=\"85\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"588\" y=\"15\" width=\"34\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M232 135L232 153L133 153L133 177M129 170L133 177L137 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M232 135L232 153L331 153L331 177M327 170L331 177L335 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M133 218L133 247L103 247L103 276M99 269L103 276L107 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M331 218L331 247L361 247L361 276M357 269L361 276L365 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"181\" y=\"94\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"82\" y=\"177\" width=\"102\" height=\"41\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"280\" y=\"177\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"54\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"312\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"452\" y=\"76\" width=\"170\" height=\"304\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"470\" y=\"95\" width=\"92\" height=\"16\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"470\" y=\"129\" width=\"134\" height=\"47\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"480\" y=\"141\" width=\"18\" height=\"23\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"470\" y=\"187\" width=\"134\" height=\"47\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"480\" y=\"199\" width=\"18\" height=\"23\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"470\" y=\"245\" width=\"134\" height=\"47\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"480\" y=\"257\" width=\"18\" height=\"23\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /></g><g><rect x=\"16\" y=\"13\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M40 27L24 27M31 23L24 27L31 31\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g><g><rect x=\"560\" y=\"138\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M568 152L584 152M577 156L584 152L577 148\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g>",
    "hotspots": [
      {
        "to": "workspace",
        "label": "Back",
        "left": 1.72,
        "top": 2,
        "width": 6.56,
        "height": 9.5
      },
      {
        "to": "preview",
        "label": "Open file",
        "left": 86.72,
        "top": 33.25,
        "width": 6.56,
        "height": 9.5
      }
    ]
  },
  {
    "id": "preview",
    "label": "File preview",
    "svg": "<g aria-hidden=\"true\"><path d=\"M0 54L640 54\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.4\" /><rect x=\"491\" y=\"15\" width=\"85\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"588\" y=\"15\" width=\"34\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M232 135L232 153L133 153L133 177M129 170L133 177L137 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M232 135L232 153L331 153L331 177M327 170L331 177L335 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M133 218L133 247L103 247L103 276M99 269L103 276L107 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M331 218L331 247L361 247L361 276M357 269L361 276L365 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"181\" y=\"94\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"82\" y=\"177\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"280\" y=\"177\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"54\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"312\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"420\" y=\"70\" width=\"202\" height=\"310\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"447\" y=\"94\" width=\"148\" height=\"210\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"111\" width=\"71\" height=\"12\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"139\" width=\"118\" height=\"9\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"158\" width=\"91\" height=\"9\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"183\" width=\"118\" height=\"58\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"254\" width=\"101\" height=\"9\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"462\" y=\"273\" width=\"80\" height=\"9\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /></g><g><rect x=\"16\" y=\"13\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M40 27L24 27M31 23L24 27L31 31\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g><g><rect x=\"563\" y=\"329\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M571 343L587 343M580 347L587 343L580 339\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g>",
    "hotspots": [
      {
        "to": "map",
        "label": "Back",
        "left": 1.72,
        "top": 2,
        "width": 6.56,
        "height": 9.5
      },
      {
        "to": "linked",
        "label": "Link file",
        "left": 87.19,
        "top": 81,
        "width": 6.56,
        "height": 9.5
      }
    ]
  },
  {
    "id": "linked",
    "label": "Linked file",
    "svg": "<g aria-hidden=\"true\"><path d=\"M0 54L640 54\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.4\" /><rect x=\"491\" y=\"15\" width=\"85\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"588\" y=\"15\" width=\"34\" height=\"24\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M232 135L232 153L133 153L133 177M129 170L133 177L137 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M232 135L232 153L331 153L331 177M327 170L331 177L335 170\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M133 218L133 247L103 247L103 276M99 269L103 276L107 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M331 218L331 247L361 247L361 276M357 269L361 276L365 269\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M184 202L202 202L202 276L195 276L195 303L207 303M200 307L207 303L200 299\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M280 202L262 202L262 276L269 276L269 303L257 303M264 299L257 303L264 307\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"181\" y=\"94\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"82\" y=\"177\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"280\" y=\"177\" width=\"102\" height=\"41\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"54\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"312\" y=\"276\" width=\"98\" height=\"38\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"207\" y=\"270\" width=\"50\" height=\"66\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"218\" y=\"285\" width=\"28\" height=\"4\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"218\" y=\"296\" width=\"24\" height=\"4\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"452\" y=\"76\" width=\"170\" height=\"304\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"513\" y=\"109\" width=\"48\" height=\"64\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"523\" y=\"123\" width=\"28\" height=\"4\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"523\" y=\"134\" width=\"22\" height=\"4\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M537 173L537 198L495 198L495 218M491 211L495 218L499 211\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><path d=\"M537 173L537 198L579 198L579 218M575 211L579 218L583 211\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /><rect x=\"468\" y=\"218\" width=\"54\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /><rect x=\"552\" y=\"218\" width=\"54\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.7\" /></g><g><rect x=\"16\" y=\"13\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M40 27L24 27M31 23L24 27L31 31\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g><g><rect x=\"572\" y=\"328\" width=\"32\" height=\"28\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.7\" /><path d=\"M580 342L596 342M589 346L596 342L589 338\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"miter\" /></g>",
    "hotspots": [
      {
        "to": "preview",
        "label": "Back",
        "left": 1.72,
        "top": 2,
        "width": 6.56,
        "height": 9.5
      },
      {
        "to": "workspace",
        "label": "Return to workspace",
        "left": 88.59,
        "top": 80.75,
        "width": 6.56,
        "height": 9.5
      }
    ]
  }
]
