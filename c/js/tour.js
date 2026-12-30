/* Homepage office tour: scroll through edited photos of the real office */
{
const {$,$$,RM}=KA;
/* the seven places of the walk, in order; k is filled with "Scene n of 7" */
const TT={
en:{scene:(n,t)=>`Scene ${n} of ${t}`,places:["The street","The building","The entrance","The elevator","Second floor","Reception","The meeting rooms"],rail:"Places in the walk",
k0:"41 Abdel Khalek Sarwat Street, Cairo",t0:"Since 1939",s0:"An office in the heart of Cairo for more than eight decades.",hint:"Scroll to enter",
s1:"A historic downtown address near the Old Opera Square.",
s2:"Number 41, a classic downtown doorway.",
s3:"Up to the second floor.",
s5:"Welcome to Karim Adel.",
s6:"Where every mandate begins.",
s7:"Disputes are prepared, contracts negotiated and deals closed here.",b1:"Book a consultation",b2:"Our expertise",
note:"Prototype · photos of the office, edited",street:"Mustafa Kamel Square · after a photo by IamDrEsra, CC BY-SA 4.0",
fl:["G","1","2"]},
de:{scene:(n,t)=>`Szene ${n} von ${t}`,places:["Die Straße","Das Gebäude","Der Eingang","Der Aufzug","Zweiter Stock","Empfang","Konferenzräume"],rail:"Orte des Rundgangs",
k0:"41 Abdel Khalek Sarwat Straße, Kairo",t0:"Seit 1939",s0:"Eine Kanzlei im Herzen Kairos seit mehr als acht Jahrzehnten.",hint:"Scrollen Sie hinein",
s1:"Eine historische Adresse in der Innenstadt nahe dem Alten Opernplatz.",
s2:"Hausnummer 41, ein klassischer Eingang in der Innenstadt.",
s3:"Hinauf in den zweiten Stock.",
s5:"Willkommen bei Karim Adel.",
s6:"Wo jedes Mandat beginnt.",
s7:"Hier werden Streitigkeiten vorbereitet, Verträge verhandelt und Transaktionen abgeschlossen.",b1:"Beratung vereinbaren",b2:"Unsere Expertise",
note:"Prototyp · bearbeitete Fotos der Kanzlei",street:"Mustafa-Kamel-Platz · nach einem Foto von IamDrEsra, CC BY-SA 4.0",
fl:["E","1","2"]}};
const PLACE=[0,1,2,3,3,4,5,6,6]; /* scene in the list below -> place in the walk */

/* scenes: photo, scroll range, zoom from and to, focal point in the photo */
const SC=[
 {k:'building-wide',r:[0,0.1182],z:[1,1.3],f:[.56,.72],m:{z:[1,1.26],f:[.52,.66]}},
 {k:'facade',r:[0.1182,0.2273],z:[1,1.3],f:[.5,.72],m:{z:[1,1.4],f:[.5,.85]}},
 {k:'gate',r:[0.2273,0.3364],z:[1,1.25],f:[.5,.56],m:{z:[1,1.1],f:[.56,.45]}},
 {k:'elevator-open',r:[0.3364,0.4364],z:[1,1.9],f:[.625,.62],m:{z:[1,1.9],f:[.625,.6]}},
 {k:'elevator-open',r:[0.4364,0.5636],z:[1.9,2.05],f:[.625,.62],ride:1,m:{z:[1.9,2.05],f:[.625,.6]}},
 {k:'door-tall',r:[0.5636,0.6727],z:[1.22,1],f:[.385,.55],sx:.46,m:{w:[.52,.68],f:[.535,.55]}},
 {k:'reception',r:[0.6727,0.7818],z:[1,1.08],f:[.55,.5],m:{z:[1.04,1],f:[.4,.5],pan:.16}},
 {k:'boardroom-deep',r:[0.7818,0.9091],z:[1.12,1],f:[.5,.5],sx:.55,m:{z:[1.18,1],f:[.5,.55]}},
 {k:'library-room',r:[.9091,1],z:[1.1,1],f:[.58,.6],sx:.6,m:{z:[1,1.06],f:[.52,.6]}}];
/* m: framing for phones, where the photo sits above the text. w is the share of the photo's width that stays in view, pan slides sideways */

let t=0,tc=0,need=true,L='en',pi=-1;
const tour=$('#tour'),cv=$('#tc'),cx=cv.getContext('2d'),caps=$$('.tcap'),dial=$('#fdial');
/* photos: [width, height, phone crop from, to, tiny preview]. The preview shows at once, so a slow line never shows black */
const PH={"building-wide":[2400,1350,0.2,0.85,"data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAAAQBwCdASowABsAPu10s1QppqSjJWgBMB2JQBdmPmwP8EhQ3aoSxjdfKkIQ4Akq1LJmAjkprNJeTzmiHGxVPNRQAAD++Q+T1Tt+DscQyGYQwk58Dc6HTKCV/Ut1CU85D4704hSDS40cqUdFBbhZ25AcSsSs6qA1LSHV49bDH+IYCI9hBK6/raZ3xLeRy6DgJbBxnAgL2AgYoex0jBXRpqWQ5ZArld1XdE2GSRA/NzuHv4VTyVQ347YMwwb32oe3GfHAX6ycQTDrRwz8mTPJa/5GchZ+eGjylgpsVFS9rmNMM0kpxc/9jQHmh6RKZdUeAdKro8czIAA="],"facade":[2048,2048,0.0,1.0,"data:image/webp;base64,UklGRsAJAABXRUJQVlA4ILQJAADQMQCdASqAAIAAPuVeqE0pJSQiLxVeGSAciUAYXge3wl/bKvqF3FXPI6cp/AJYT5WeFfoWEPHZOXaqi6zXMP4heqanw8Rv+MIzuBVkv7YcAh/SUXAJ3pI5ioNeoGl5nc2CxI/ldTRfM7AqWCbf7ib0E92b0jWMoBx7Fdhle90SWmtjfIUFqMVel6PImzjpoGnJpw9/szv37sY4J7mn2U5OvPgPI7BYfgll6YmA8l5BQjYpsud+GDHY6ckZtsDhiae/muZPw83bEPnex8P0bdGqrVFpaNkrshhKc36m79WFBP3QvXGIYUMCvEtPDkYJs/NCMcuu07MuhfQhJST0jR8rqGx+r0zb33BbzuQPyUolPR31qG6grEOc+8wAgMhP7vNfV3NivAz0RyWeObxxPXCQ6o3Xex7t2TCuVWcPlk486x/4JDQ52QOWweKweKey2J8hgPY3KTw5eltvuOkPebMa9J9wMP9TU+BLD+y3f6xrPimoZmhOxY4KeHZKbHNRgevMzlyO+ZjcW5A+jd7bNOKT4dFbyx5LAAD+9oU7S8YydOkUHx2ue7wLZPBFv7PovQwnWwVLP+oFnjv91T1U95N0GhqPRyRyUJQZ3Ml6bpxNAitYx0f+3SccDdmz0qRA3znUCnLjGYv7rG6cMFGpztEOFqBEuoBfCSjeZbxOk56b9gQbO4V+qX/NComk1SbWDYztzlmV3OKBSCsiG4TApTAdZ7m2rPkXhwkJvZz8KJXHkWNw9fJ8r7eeunAe86Hk4K4AZreXoQQdhJpDSBJ3WpcSnR71Z2p5VEw+ufG7i87wwjCBEfCBy7WtgW0rJq79rJa32PdU8O8gAOA9jS8/0Nvj/NgI9BLXSiwT/0alo97pvsKLzp+aibI2J/UZk3TdfYJy5uvnwrkiP1IVeI9Yn4f2NeB5+SrzskR6929esnhBl65xU6AFDcsqaJE2KfJiWpZ39CAi1lmz4FnRHLEpxTeu4bXiXvtmZ5UdLx8PyNFPl5iprvg7nDfLO1fFX7KYknNYsiPqoGItEkcF+Rzc3WqrRi9aGKq3aqgb2NK/etwAlndqNbhlBIfq3nasWYNqLnHtDWqDKFk5oDBW9Fn8h0sH/ELQ/Nz31iCBvAuKQeaYj9GFjMzXQx+ShvUyboQIawkxx4DITxXaf9p2vcCAcxbzHuQ+bYPg9ie1U6wikMVALuAgilKnBSKDOsTI5CGHQoeet5T50+q2bg4tJSBEO+tEhHbQ8fM2oeS/Wz6Dm3jdD2px4d1cbaHeNbsGIMhilJneJ30aigu3eiylQ65cL1STFREkiMjRR0Z6cm351N7569jDMZGoqySOgVWhsI/GvbJrFQF92vhKHVmg5mpc6P3eaDVK36vyDkSIob1q29ZEQJYqSXPn/o3o6xOWNIPNYshsOzel0I07YNYZkIYCOShs05sPzQ+0lCH5DDFwRlLR9cy7EZ2/imgUqwHcnpN8rFcwA4kSd/qQC+abhjTfkU9zAzfvWO9FPzPR2KfIUXixU/3rtOvBsbwyFQ1s6nOIj0Er1aeveqmCPcecyDtm/1VvNB5IFoWkpjQl6UOqFG6VZVFWYszJ03TEYi2U+trn9MsZMgXCHziwFmZLrQ5qiW6DYawIDslc62fHcbX3oivkp4IXIajvUKqTKegAaqm7f0TyQ2EXqiStommwj/xqZS/ykDICB7lNu9TelvTLSHvCS7HWFbwmsRlD2SX6/NWEIsJ1OI28IZfi+fuEA/TfngPbcOL5tjWtkafy3G1XJDSNutSZKv+IYzN4HXu16E3YxooJ5uQVYpZ4y8i2fsNwz81rJlQlPZfPQoFyOG4Rre/bAIXLD9yWn06TBxfSLO3aNUDzj8ICc5YEJMNULfVIDC/qaWsayAacOtxWCyYa+GVGT73gR4jE1jjftfOY9ROPbu3IQZicBgrLrU0zAfeu8X0Y9udSGMvxwoQRRrvm4HpNQ77y4ui9enR5vk99ePntC+L3qjFmQspfLtqgnimgdO+GBePXDgsgGKHiuZ/5gLcxsh7AhQqH36+FN4Dprtvpunhr/aTkeZfl8O0RkYLDuCBMXkFSG0mA1/etpVgu6Sqi+0fUpZFYihTb9AsUAOvrBzjSO6j6EdRwFw8VQJqxITiqtTx9HR66jYu7FEy1vy4W8ag3Klpdz3jKmted7AByBn60Oj3Epr2gnp05JDUHjHdhGKQdP96Fs366QfKe1ARZW7WzLXeI2XuOk6lyz+l/KDFx05/oDaOa5CC23H+FPQHqtDBVXS0Sx1/hxaMoGGLmJzru/L1+zvQZQEAdzdQ1NBrfwAnrslpaEVjSjfYz5nFqOuG1iXO9XAbBuxpU8yIMlAoIwOpZ+VwVKhu8LYnvkeeLJUkxveI0DjHOZgNES4UqcvyrW4JabVnnXaVvRVCLgVx7iZfIENwg09PV94dpoE1HOV8W1349sIUWnfTBzJtENW2rGj3JieO59rDG6VYDP9r8rmKjAxDx1DbElNzfF/8Jh+XeQOMamWoAyToufyVuSqH+9w4KUGVIgqECum784iV5bGFFME+WADfLokQUECoUcjde8MTlCzZ9FJ83wyHBazSsr1+LOIxHu7+J4i/5EwHcB4s+b5dnTBt9TCSSh1ol8ci23zW4Uo6bNyuwEZQ/3HPStzMu5IJXuSJpwL3Ja8fhtbMh41McSZc5nneEFfa3lC60h4Tgnj/1ibVK/mDxItdnEZa3/CMGt6V4ijIGS9t0c9h0Imqhwqb17E1B+GBrXwDJBD/W2iby7R5t7TJIPg+xrIRg68wJ62yy4lxZ1onqG6FJTKj4i29tTCTmpGiHXfUDZcA+GipflGPPxURQbdv97Lknuf4cdlb3qJY+qnFbeE2k7dCB46dWUcDQyG2dK1NG8lBNWx/zh52yUJiEqh6x18K1LK7krl4L8kktX4m649BXLwU93vsn3oI1gC7Bl1w3qIozvcdgrh0L5N12uGxquItb05Ql8EisJn4gZ+Xoxx99sgUmyjVhd2d+oX9GzBxeADdKklsNDhMCKaK5T+TWdY+ul0MjDW4VySe2nZcXNn3Qbg51N38pTUPNT7diuOV7H7jyc/p7kcquTdDow1CxRMcjEtcw1wxSthSYL4kg4AGYwmPwzDApFESdTDS+fjFO4cAOQpmC32eZBVcDaZJnYiTL0iAT4lkduBlT1gr5spDKegLAJtGz3Ul8DDlyuS8pQWzzx18AlKpw6nCqVxd5fBsT7+HmjzwUOvmvE/gSvfNTKyOwPsNF78nYLO0KS10IzdUHNfAG+FuU66Mbad/J8eQXIkw8UT3oQjy7RC8AAAA="],"gate":[2400,1350,0.2746,0.8458,"data:image/webp;base64,UklGRt4DAABXRUJQVlA4INIDAAAwGACdASqAAEgAPulurVIpJiQipBZskSAdCWIAukPo1VlGhZtOy+pMD/HKtKsqkxPjfM5svinphVs4+AjV7HMQMzZguT4CDGL6Upd4KmXXuXzngjr3QSmR5wBmYcr1OFzLZeFFGOu9XQkSGXep/GfOti4HQNKn6z7Aijqss4rqFp3gnTJO1y9ntyEv3MXWVj3tGwQUriMsnscms1oORdBrNqUOk1uOrth91nVnIA9Uf4LCZkdiE6Er2GkEEeHchcNB8vMqZG76muoAAP7Yn4Qj2Lv/yLwTKvBbtidI7/RsAcA6SrEC825KppYOl9eM1H8jcuOLjVBZGw8puFV7EEwFlBb1kV+GZ3ZlaLZb3FIsLbHnCUAjbRH+8mH08uAMKsTGBVDCLGlifEKtWn1YNfh9j9OMVwBtMTlbCPD9eEIy1/xtdmDQFPYAcjG0RWhGy8Pskf09xUr3tq1HA/v7OyjRKRi/B05Ffal7omLBQ3LKcv70wgAWqHeIEBzBQ7CtuR4sa2D7Wk+zM6zkBaDz9cmLJ3NPjfCGlyvpL2HghesoY2FMrS0fnoqfN/pYYTzIWGIB6ARbq66yZQgR7ipIwCOY3wH3mEa5aKxPAPMJ9CDAPx19b4QzjZ4Gxd2iySs6hgIpi8BxurUS7kJV+jHGBTwWUZLnTn0ZqCw7mLjOmwMB9lWM3J55+AHwGDzeS1fRjjc/ByHGtQ19KmApGww1j86JebiMn1Axl8KuQ9DnhwUfHJRPQcbzjM6Jusk8BPSpD4YHjA/iNZrm4NVk7bn4xMwBRLMB4BB0Ip9mOI5lBnfk+nqlUIEyravKPk0KIUPL8LUdeRjoELsAZTWx18xKODBJUYZL9SBzN8bdpfVmcd9T5Bhv0f35nLsWhdv36dagtqpHEAT8rtzoXc1Sjb03lrOh+Jh1PcN5GIEfHNC4LZeiF1kugO8GZ4mMUCZl0sMzbYf2GFVx2xzu0qLeXRXREnBTUIgFyEm0wjtzwOe6/RRiDJxMcRCHbqHjOhr6lvXiCtxqyZLoV78q9F16MfgAUcyP6r5DSCoj5lMOWmivBulPwsgxJT3KCEHn+D7ip9k5FNJwpah+Duf+YgbGZLjwTGGjXMVS16C/n0aSNUQzQ9PQLmty9SNFLe5Kz2slJXJylVXbdwoEjkJQMzr3tjjHWGypomydy+rtzndTl43avvUT4Av5fGEfRagCEEcjnO299KcA4G5mXbNSL/1C5WxkCcwmHhU0vuZvQf8Sw4ndQRq+aRVs73oCDKiYboRpS0Fdo/WRWpx+UDlPVrbYk1tou0BOgAA="],"elevator-open":[2400,1350,0.3396,0.9108,"data:image/webp;base64,UklGRrAEAABXRUJQVlA4IKQEAAAQHACdASqAAEgAPuluq1IpJiOrqBTaIXAdCUAYIss769ayzKPi4/LuoYBXDhQ/Hq71PUTcpdjlzPvQU8cSwEyDXc8Al0UgDMmDTtKLIbpCBXfxhH8dHoWAj9RjphgZXnPMgY8VFHroqlo5fr1zDFZLU6FwYDY2Xc1cz1tIxxPjauaCkvYP03Dq4K+Sv517da1MaD4AN+zS1XwS+j3hkJ2EGdW9P9oymCNo/STBVatH6OC2RDTHlEH14ctrzlZF+lfKgWU6XpKduh//VnvPxPKubUsfzLm8bj64eBVNSgu4Ad3iwjxJ350quAD3jYPUYADOoEjq1CyZvMecF6tN7lqJLGvvTI7lC+t/mlxf1QpsCeiIMtJX6NLYm5b4sfGMTWV7VXd3my0nWN9vlubIatk2mEDAE59hy0y4iA80BOGcftEjtkozQELtzm9Gt7zev8oX+a+ywkkLfEbZHfKuJeOP7PUPZD4ZELjC52ZXSjzc9ZI6qv7SyEWDZCW9iRpQNh3fsIt+Yp244b7z6LGWGbkKKbmCqCROrmNsIEhSLkE2qbgHfBTuLcJ8ishgYfVKwHcyB9xvn8pJ6Y27gTk6VRkv1/wyBP/rNxXV1G0zl+Bka5W2bJzBWEPAIdBwkedYBRdiVfIUCjHzD8OZmRAexBMCNmJg13d8EDqZnoGt4gadvXmb8hMKdtx+rZ55TtT4LL9oWVDbqGilcQ66GEOsvqyH2h7soC3om2QKSgrq6wqHnaHIDrZYR/XwlZCvOi/zunfwgJHMGl13oqYdbXWagiW0Y8HVqsF2sBWkg+F+xXDcbpk2HGGhfXqayc0F0wZiq4zW73A6kVuFTDpGDVKpxHrmR2ZQqFBpDuTTO8wilXIwBsGa9Vm85pAzEpTOeyk9gCVjpnhdMzrKNojhg3Ru7+PkNKE1hOuTag/GWD2lTam4eIntnw/c53vPt4H4kk395wQYPP/kVSwpYFIn/AL0aWoJz6YWAoz9hP7lDcglqKwp6Hkeq2Mfk0zmfvkQa5fb8Ed1697Gw71B6l5okLyJAle7SyXzdGhjUJeaz9slF/avmKAI68+ZR0NGjxCWUNlVh0iNTeaqxQ4pK7wWkX3yQnW+WaeUGdQg/xaZlUTJT+c+6EQhV5iNOvYSbY3ONBXmuKPsw7gjjce6VmRdAEE6+hcmM58RCNrqXRfYW2g3sFZA+NZ78LARZayb7bu3RVOwNUE95nrUBD1GTGQJ+LT+ahcSr2/meH0vdFzUbgoukvV6FyQOQd7QpLHb02lILKUg/L3I25mICganLpl5eU3ANKF9YQQbD0A8hv86G3Sx/luNQH8pvDXfl7rH3fsavaD0hox7UTqeN/kwX/meBQWEJDcx2rWGpbxjDvoXwbSGCvHehcWwlcldv1TGnL7Qi/dh/tx7mo5+Hs/WZeOVv0SuXJS1DDnhGU9O4M++HbKGW9FD3jUM4Bf9BGd9D23OBBXlBCqBP8el5lODwTjYy6Nh1M/O+2r7HTy90ljyUMnpvcZNwpdCqfbhC2hUgPldmihbrjMlM1egbh+hy8xxfjhgHELvmt6/VCRhAqTgjP91f2a9piYAAAA="],"door-tall":[2400,2190,0.185,0.885,"data:image/webp;base64,UklGRmgDAABXRUJQVlA4IFwDAACwFwCdASqAAHUAPulorFCpJbKnKBQMUlAdCWUG+OYzgCX4gWFbxTM5X8B0clYtrTxwcrsrsnN1r6SCj4WFVVmbMMNvif7xlJonciqq5DbBSD4YhVa6HzUqYm9Vgm/u3k3e1Un7UB4Jb3ENIbZ0cJ3yQ3Gyd5TlksQvE0zy8dncS5+YJuCBjhxULO7VpGl3uty8Dhq6EXcMSfhg6qU5piphOCkvGC1ecvsTZRDCQq5hYhS/NCcb/3hW9ebUfQPTrC8OttGrDnAA/vChV1RYoe6tbuOzG4A0SZ0+QZTEImQku0AQVeUPUqMDoyAtTpQHPx7JauWde53t+SsBC0zMVjj50Ep8ElnBlfOI/7++heBJWZ3D9Rt5ME7Iy6PWJj5ghXOJh1/ZOOb2+mKjLRP/xkeo0Web19QgxSA8hWQrJcts9kDw3Iy8mP3wHaHK5Xo6n5ozs+n/fV++PtmsF4TrVxHTtfzuRx27flTHux/3SdnwfKLT5e1rNk3AIwKLIZ0PjJ1DP5P6POw+USdPoAtwr5o0ZeN1jqQNloU4wazVMPdF+ygHhcRoaGsQSrQiGBArL2IjpfNwsO3IUMatMiY5XDDcAZrm1ygApRq394p1Yz8LZbAlYN0cf46OTziQZIQ4CsjzVd4Wx0FT90IA6IJl5SLZwhfrmLoYbChiVV/L0AfmC1LoWbLDLqjcOT2mqmczA/pBUuRKZVaJi/IokSVHbuJPV6DWm21inlc/mr9gYuoWl+bQAwAuMZ6MaIicassxO/uw9mt8ZadfKbJsSENV4Ty76NMwyfDvc9vnDFgrrfzftTc34PPmQTPIq3OoqCNYCRhsIYZpmODbwWImq9Qv1CNWz1mJhlmgm9gJlXUYN/pESdkdeTYXy9DQuh+T6GZC+Ttz+iCxz0S/Z5hrcUUypW2NdBLJzjZ/0KZBhQMENjPSDmMFJlE+25z22ss415cbvlMNUDUKKq5apq4YHQJt///jn95/dY/acrA+JwZfmZ42RYEw3UOKNhmRATqeBE5vPZoTS8lZ9/TNv0H2F4Fx/2WM41/qJdQZFlXa0u9yI0WpV3AcG6d8KaM2ZFagucH0YerNL/DvZTJsHo6/rpP5a1L49oMSmZadG1h02VHqf9ol6tDFJxhnoJv6HUAAAA=="],"reception":[2400,1350,0.1142,0.8458,"data:image/webp;base64,UklGRlgBAABXRUJQVlA4IEwBAADQBgCdASowABsAPt1cqE2opaQiNVgMARAbiUAWpCgAVoFzE3CYlzv3+HBQ1mOkrLp/YuKV8pE2POCwoSY14AAA/vSol71nUtSmio1fjAW6Xhs1AfUwoLaCUY6KabWW7/aLrTehMct5jO7zGYJCZf7SiVLrJZBYPXNFsit08OTu1ZflrA7n/q5Gx/7dScxUPvRzQ6kqfWq+M5wEoylAXovHfNZteuXHil7fSiN/5ggDSnDIYHphWrigxPOpkdYjv1oI6/wcq8wVFXVoxtpo9uFzJ1BPUJEU7KQ+5VsgaW4YDGhQU8TGx3DWvlMRpCbofs5eUYUsbY/VOoQ+FIhJGAVyOex89mNrhXpQ4qbgmnerDIUzUEB7CgFmLITgcfHD2bMdRr6dVUk7uZWV81mSdHph6HIpjmSMp4GWZYt81e4AkcJmbv8V0/KAvgAAAA=="],"library-room":[1920,1080,0.17,0.87,"data:image/webp;base64,UklGRkoBAABXRUJQVlA4ID4BAACQBwCdASowABsAPu1oqk+ppaOiKqoBMB2JQBhs6sHMJw/r/5Ff1y93VNfXCishbnpFnC3IXlU0uACOh6VXrJazLUGcvIAA/gX9aC8Hu+ezWRc2KXFFd9Fwi8jvmik0NE0FI/TcbWX80zm/b+CjfwTU+ghZdzYBQGK7XZepnjA6ayRjtWOmCS5DUYeAtLzGfEByvldrPXL2nesBKkqc4JTzIcBruZIU0JJNEzYDjd28p/R926w6wI/WDWq9Ba8a8ZVxxqh1e6yx7lG+tSX32hFqUoYslxLM39+exUM/U34wx3Pav7tewguJl9NlkaDUnt3qVkLGtWXTJe3YBr7ifgE3CjclAAd0FHGArWQOcnw1OuiC05ynbb+PhDNxojWV1qzLUJ0dz0F7gXHGulhkU/200g/XsBqbuJaaYQOeAAA="],"boardroom-deep":[2400,1350,0.2142,0.7858,"data:image/webp;base64,UklGRsoEAABXRUJQVlA4IL4EAACQGgCdASqAAEgAPulqq1GpJaOiqNLrCSAdCWNpZVkIr15nwQs4uPy6iB46bW4+F7S/rZJXd6J+7mmmigb7QW4EtAr7PCsyaA2iAvGNtIfY/lfsRacKeggK+HX1cLsAww4REUiHqZm+nFD0e6fjK/acVVtAzIU3mhpBYUr79B7JqL/89cQfrmtlFDJGubC+XPHhIgv1bLpQ7da0gt8A1Y4TtWg4os99F5sTu+eOOuPnkwxtF6YRXAoLjafOzPxn491eE9qCYumAQYCeAfzhAX1rkyZPzBkUowVFnvPlLAD+vy0IVYYdbLE1Zsrl3ahn6+5W50r8b+27rPHjVQpiej4KbleXhuUkguYBAkpxlCAFcdbEKXsfFfzfcyolwrWu/MsT58vxSLZpfCfRQA8UXVqf1e4MJBQtVpjwZbxZ/L3PcAgpr/HElfO9drplL+UMA4Xg79In3MViPHicT4zu/irDgjavzlAExfnpZjfriYbm5z81ilpsEqWSKrUsc5uESTXncnd6RBFg2YgOmmAbLIzE+P3CF5gMFpJZfl48MYp/aFxq2m0eNl9ezFtqWa3Rraay2BR/mRGaL8O5dyCNCvIliRA0kQLex9X74dgTGPsaxwqLPhRE9wEnlzAf/BdUydOAeMOERwTAzosJzotgTCiUNaHs7YjDNfqr67lYSLAs2ZsZOp6ZIqB+MkfUxN1Sii+FyQj6Jg4atKc9JIxWoV+wDC1ReK2OR3UcbeaCEZLv2eG4+liQvsg3Ru52LkcXjWg/oqxr+x+XFmfh7E3queN44d+hBhJPkI0f5cQ5Rzm1eehXPxBXScx8OOv6PwXnxIu9F7XkpEZPc9hSEahbIJRCgl3DR+d0T9hzCcssuTbYQRilzHBxwFVfyRfwB6G27r0aURHKEzm2WxvpK0bhT6h7hEWh1TUn+EniTltP0+/QX32i38ktZxNAGZyIqPr4MsDgRJ4ziJHISRf4OwwlOS+/1R3UAF1vB9JLrU7PJbg2cctVSqG9Q05C/5DwANKr6Ms+NtCbmdmpXc2fWAIiKtqXCwAQxKEUgFebjPm5pgY9IKGqNshucHcw1eJorz+QXm5BAtw318r1BX5ntjj6dXOrOTSIzt1hNG+9JF6LR40oYU4qIfPX7a93zfT2oFPxcwddtD49GGeHuRN0zoh9ROqQITtC0m7kocQbUvMuUoTS6VNwVvijTIyI/DxGGIXTyELqr6XCag8CJnuIb1QpFfbrHUfvNFm8xsSUMBIIEbPece0WgZtKq77DHe0v60BrMERPc7vMJE9NBK1x4wPWN7OdFNIHNpnslcFouSZFXVHH8i4IijCm24dhDa/UlyH02AzqWIivn9XGmGIzUcu6t5d9NdsMI6SLcyykwwMWmzKqvKFg4SbtysMYbSoYS3+7UxW/+HVjJtar25R67cByPZ5Jfanip0PrdU6932P+FaNkeKIfTuhI40Az7Kp2LzjrVsjsHbKrt5iwSeKkfi0h4ABnwH9O40s6WMmxBkRMd2uUWOBGahVaDvucr/IHBpuq1Hhyupp9/kBqRXPAe+L8+FLDHPCXzICERJDFNo6DV5Q1fXHkxUZIKvN2DAZX2MoEZbDtQCUPxVjQCUbh8AAAAA=="]};
const IM={},TH={},ORDER=[...new Set(SC.map(s=>s.k))];
for(const k of ORDER){const i=new Image();i.onload=()=>{need=true};i.src=PH[k][4];TH[k]=i}
const small=()=>mob()&&W/H<.98;
function load(k){ /* one photo, three tries, then the preview stays */
 const s=small()?'s':'l',key=s+k;if(IM[key])return IM[key].p;const o=IM[key]={img:null};
 return o.p=new Promise(res=>{let n=0;const go=()=>{const i=new Image();
  i.onload=()=>{const ok=()=>{o.img=i;need=true;res()};i.decode?i.decode().then(ok,ok):ok()};
  i.onerror=()=>{if(++n<3)setTimeout(go,900*n);else{IM[key]=null;setTimeout(()=>{need=true},4000);res()}};
  i.src='tour/'+s+'/'+k+'.webp?v=4'+(n?'&r='+n:'')};go()})}
let busy=false;
async function queue(){if(busy)return;busy=true;for(const k of ORDER)await load(k);busy=false} /* first photo first, the rest behind it one by one */
let W=0,H=0,DPR=1;
function size(){DPR=Math.min(devicePixelRatio||1,matchMedia('(pointer:coarse)').matches&&!mob()?1.5:2);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);need=true;if(W&&H)queue()}
const fit=()=>{const r=cv.getBoundingClientRect();if(Math.abs(r.width-W)>2||Math.abs(r.height-H)>2)size()};
addEventListener('resize',fit);if('ResizeObserver' in window)new ResizeObserver(fit).observe(cv);
const wake=()=>{size()};addEventListener('pageshow',wake);document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()}); /* phones may empty the canvas in the background */
const MQ=matchMedia('(max-width:1040px) and (orientation:portrait),(max-width:1040px) and (max-height:500px)');
const mob=()=>MQ.matches;
const ease=v=>v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* photo covers the screen, zoomed around its focal point, never leaving a gap */
function photo(s,p,al){
 if(al<=0)return;const sm=small(),o=IM[(sm?'s':'l')+s.k],P=PH[s.k],full=o&&o.img,img=full||TH[s.k];if(!o)load(s.k);if(!img.naturalWidth)return;
 const m=mob()&&s.m,e=ease(p),mix=a=>a[0]+(a[1]-a[0])*e;
 const iw=P[0],ih=P[1],cover=Math.max(W/iw,H/ih);
 const sc=m&&m.w?Math.max(cover,W/(iw*mix(m.w))):cover*mix(m?m.z:s.z),dw=iw*sc,dh=ih*sc;
 const f=m?m.f:s.f,sx=m?W*.5:W*(s.sx||.6),fx=f[0]+(m&&m.pan?m.pan*e:0);
 const x=clamp(sx-fx*dw,W-dw,0),y=clamp(H*.5-f[1]*dh,H-dh,0);
 cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.globalAlpha=al;if(full&&sm)cx.drawImage(img,x+P[2]*dw,y,(P[3]-P[2])*dw,dh);else cx.drawImage(img,x,y,dw,dh);cx.globalAlpha=1;
}
function bars(k,al){ /* the lift's iron gate slides shut from both sides */
 if(k<=0||al<=0)return;const n=9,half=W/2,step=half/n;cx.save();cx.globalAlpha=al;
 for(let side=0;side<2;side++)for(let i=0;i<n;i++){const off=i*step*k;const x=side?W-off-step*k*.35:off;
  cx.fillStyle='rgba(12,10,8,.92)';cx.fillRect(x,0,Math.max(3,W*.006),H);
  cx.fillStyle='rgba(196,160,96,.55)';cx.fillRect(x+Math.max(3,W*.006)-1,0,1,H)}
 cx.fillStyle='rgba(12,10,8,.92)';cx.fillRect(0,H*.07,W,Math.max(3,H*.008));cx.fillRect(0,H*.93,W,Math.max(3,H*.008));
 cx.restore()}
function prog(){const st=$('#stage'),top=parseFloat(getComputedStyle(st).top)||0;return clamp((top-tour.getBoundingClientRect().top)/(tour.offsetHeight-st.offsetHeight),0,1)}
function sceneAt(v){for(let i=0;i<SC.length;i++)if(v<SC[i].r[1]||i===SC.length-1)return i;return SC.length-1}
function frame(v){
 cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle='#1b2233';cx.fillRect(0,0,W,H);
 const s=sceneAt(v),[a,b]=SC[s].r,p=clamp((v-a)/(b-a),0,1),XF=.35;
 if(s<SC.length-1&&p>1-XF){const k=ease((p-(1-XF))/XF);photo(SC[s],p,1);photo(SC[s+1],0,k)}
 else photo(SC[s],p,1);
 if(SC[s].ride){const g=clamp(p/.14,0,1)*(1-clamp((p-.8)/.14,0,1));bars(ease(g),1);cx.fillStyle=`rgba(8,6,4,${.25*g})`;cx.fillRect(0,0,W,H)}
 /* captions: one per place; the lift keeps its words from arriving to leaving */
 caps.forEach(c=>{const i=+c.dataset.s,last=SC.length-1,inn=clamp(p/.1,0,1),out=clamp((1-p)/.1,0,1);let o=0;
  if(i===s)o=(s===0?1:inn)*(s===last||s===3||s===7?1:out);else if(i===3&&s===4)o=out;else if(i===7&&s===8)o=1; /* one text for the two meeting rooms */
  c.style.opacity=o;c.classList.toggle('on',o>.5);c.style.transform=`translateY(${(1-o)*12}px)`});
 const rd=SC[s].ride;dial.classList.toggle('on',!!rd&&p>.1&&p<.86);
 if(rd)$('.needle').setAttribute('transform',`rotate(${-62+124*ease(clamp((p-.2)/.56,0,1))} 75 78)`);
 if(PLACE[s]!==pi){pi=PLACE[s];$('.tnote').textContent=TT[L][pi?'note':'street'];$$('#rail button').forEach((b,j)=>{b.classList.toggle('past',j<pi);if(j===pi)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
}
function ticks(){$('.ticks').innerHTML=TT[L].fl.map((t,i)=>`<text x="${[26,75,124][i]}" y="${[64,31,64][i]}">${t}</text>`).join('')}
function places(){const P=TT[L].places,r=$('#rail');r.setAttribute('aria-label',TT[L].rail);
 r.innerHTML=P.map(p=>`<button type="button"><span>${p}</span><i aria-hidden="true"></i></button>`).join('');
 $$('button',r).forEach((b,j)=>b.addEventListener('click',()=>{const [a,z]=SC[PLACE.indexOf(j)].r,st=$('#stage'),top=parseFloat(getComputedStyle(st).top)||0,v=j?a+(z-a)*.3:0;
  scrollTo({top:tour.getBoundingClientRect().top+scrollY-top+v*(tour.offsetHeight-st.offsetHeight),behavior:RM?'auto':'smooth'})}));
 $$('[data-place]').forEach(e=>{const n=+e.dataset.place;e.textContent=e.classList.contains('k')?TT[L].scene(n+1,P.length):P[n]});pi=-1}
function loop(){t=prog();const d=t-tc;if(Math.abs(d)>.0004||need){tc=RM?t:tc+d*.14;frame(tc);need=false}requestAnimationFrame(loop)}
function lang(l){L=l in TT?l:'en';$$('[data-tt]').forEach(e=>{const v=TT[L][e.dataset.tt];if(typeof v==='string')e.textContent=v});ticks();places();need=true}
lang(KA.lang);KA.subs.push(lang);size();requestAnimationFrame(loop);
}
