import sys,os;sys.path.insert(0,os.path.dirname(os.path.realpath(__file__)))
from render import *
import render as mod
from mathutils import Matrix as M
def cable(pts,rad,a):
 d=b.data.curves.new('cable','CURVE');d.dimensions='3D';d.bevel_depth=rad;d.bevel_resolution=4
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for bp,co in zip(sp.bezier_points,pts):bp.co=co;bp.handle_left_type='AUTO';bp.handle_right_type='AUTO'
 o=b.data.objects.new('cable',d);sc.collection.objects.link(o);o.data.materials.append(a)
def lin(p,q,r,a):
 p=V(p);q=V(q);v=q-p;o=cy((q+p)/2,r,v.length,a,'z');o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
def studio(col='b7c2cc',z=0):
 box((0,0,z-.12),(200,200,.24),mat(col),.01)
def conveyor():
 bl=mat('064195',.12,.344);bl2=mat('136de9',.11,.35)
 for p,q in [((-5,1.6),(-3,1.6)),((-3,1.6),(2.7,4.9)),((2.7,4.9),(4.21,4.9)),((4.21,4.9),(6.11,1.55))]:
  x,z=(p[0]+q[0])/2,(p[1]+q[1])/2;ang=m.atan2(q[1]-p[1],q[0]-p[0]);L=m.dist(p,q);end=ang<0
  def seg(t,y,h,l,w,d,a,be=.02):box((x+t*cos(ang)-h*sin(ang),y,z+t*sin(ang)+h*cos(ang)),(l,w,d),a,be,(0,-ang,0))
  if not end:
   seg(0,0,.02,L,1.7,.22,dark)
   seg(0,0,.14,L,1.65,.12,bl,.02)
   for i in range(round(L*2)):
    t=-L/2+(.5+i)*L/round(L*2)
    seg(t,0,.327,.067,1.57,.29,bl2,.019)
    for k in range(-2,3):seg(t+.088*k,0,.19,.012,1.645,.025,bl,.004)
  else:seg(0,0,.13,L,1.74,.089,alu)
  for side in [-1,1]:
   seg(0,side*.912,0,L+.144,.106,.44,alu)
   seg(0,side*.912,.26,L+.109,.066,.34,edge)
   seg(0,side*.912,.44,L+.11,.094,.054,alu)
   for j in range(int(L)+1):
    t=(j/(int(L)+1)-.41)*L
    bolt((x+t*cos(ang),side*.978,z+t*sin(ang)),.042,'y',dark)
   if not end:
    seg(0,side*.791,-.32,L,.08,.13,metal)
    seg(0,side*.871,-.23,L,.19,.041,edge)
  if end:continue
  for s in [-1,1]:
   cy((p[0],s*.998,p[1]),.19,.137,metal,'y')
   cy((p[0],s*1.077,p[1]),.107,.099,alu,'y')
 for x,z in [(-4.65,1.42),(-3.2,1.42),(-.66,2.78),(2.93,4.72),(4.05,4.72)]:
  for y in [-.762,.762]:
   box((x,y,z/2+.1),(.18,.177,z-.1),alu)
   cy((x,y,.135),.047,.24,metal,'z')
   cy((x,y,.053),.137,.106,black,'z')
   box((x,y,.26),(.206,.201,.07),dark)
   if z>2:lin((x,y,1.11),(x+.72,y,z-.09),.07,alu)
  box((x,0,.55),(.17,1.49,.178),alu);box((x,0,z-.19),(.17,1.63,.178),metal)
  lin((x,-.7,.58),(x,.7,z-.21),.04,metal)
 for y in [-.76,.76]:
  box((-.3,y,.53),(8.68,.13,.13),alu);lin((-.66,y,2),(2.93,y,.6),.074,alu)
 box((4.1,-1.26,4.81),(.63,.56,.67),metal,.1)
 cy((3.38,-1.29,4.8),.261,1.03,dark);cy((3.38,-1.29,4.8),.29,.75,metal)
 for i in range(12):cy((3.04+i*.058,-1.29,4.8),.31,.027,dark)
 box((3.53,-1.29,5.13),(.48,.42,.13),black)
 box((2.94,-.97,2.61),(.92,.41,1.22),edge,.05)
 box((2.94,-1.2,2.61),(.88,.085,1.18),alu,.03)
 for j,a in enumerate([orange,black,pcb]):cy((2.71+j*.21,-1.265,2.83),.074,.101,a,'y')
 cable([(3.57,-1.17,5.1),(3.32,-1.71,4.05),(3,-1.1,3.16)],.045,blk)
 studio('c2c9d0');setup((.37,0,2.54),(-10,-20,11),13.53)
 render('conveyor',1320,878,18)
if __name__=='__main__':
 conveyor()
