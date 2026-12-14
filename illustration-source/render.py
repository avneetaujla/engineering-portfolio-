import bpy as b, math as m, mathutils as mu, random, sys, os
from math import pi, sin, cos
from mathutils import Vector as V
random.seed(71)
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=12; sc.cycles.use_denoising=False;sc.cycles.max_bounces=5;sc.render.threads_mode='FIXED';sc.render.threads=7
sc.render.film_transparent=True
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
def mat(c,met=0,r=.32):
 a=b.data.materials.new(str(c));a.use_nodes=True
 x=a.node_tree.nodes.get('Principled BSDF').inputs
 x['Base Color'].default_value=(*[v/255 for v in bytes.fromhex(c)],1);x['Metallic'].default_value=met;x['Roughness'].default_value=r
 return a
alu=mat('aab3c3',.86,.28);edge=mat('dee2eb',.8,.22);metal=mat('474f5f',.88,.32);black=mat('090b0e',.8,.28);blk=mat('030404',.56);rubber=mat('080a0e',.15);dark=mat('111419',.86,.28);hole=mat('010101',.05);white=mat('eeeeee',.15);orange=mat('ff2501',.56,.24); gold=mat('c0862e',.75);pcb=mat('03231d',.32);track=mat('10463c',.55)
group='default';groups={}
def obj(p,a,be=0,rot=None):
 o=b.context.object;o.location=p
 if rot:o.rotation_euler=rot
 if a:o.data.materials.append(a)
 if be:
  mod=o.modifiers.new('Chamfer','BEVEL');mod.width=be;mod.segments=3;mod.harden_normals=True
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 groups.setdefault(group,[]).append(o);return o
def box(p,s,a,be=.02,rot=None):
 b.ops.mesh.primitive_cube_add(size=1);o=b.context.object;o.dimensions=s;b.ops.object.transform_apply(location=False,rotation=False,scale=True);return obj(p,a,be,rot)
def cy(p,r,d,a,ax='x',be=.012,n=72):
 b.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d);o=b.context.object
 if n>8:
  for poly in o.data.polygons:poly.use_smooth=(len(poly.vertices)==4)
 return obj(p,a,be,{'x':(0,pi/2,0),'z':(0,0,0),'y':(pi/2,0,0)}[ax])
def text(s,p,size,a,ax='y'):
 f=b.data.curves.new('label','FONT');f.body=s;f.size=size;f.align_x='CENTER';f.align_y='CENTER';f.space_character=1.12
 o=b.data.objects.new('letter',f);sc.collection.objects.link(o);o.location=p;o.rotation_euler={'x':(pi/2,0,-pi/2),'y':(pi/2,0,0),'z':(0,0,0)}[ax];o.data.materials.append(a);groups.setdefault(group,[]).append(o)
def bolt(p,r=.096,ax='x',a=edge):
 v=V(p);u={'x':V((-1,0,0)),'z':V((0,0,1)),'y':V((0,-1,0))}[ax]
 for d,r0,h,ma,n in [(0,1.24,.09,blk,36),(.12,1,.28,a,36),(.27,.56,.025,hole,6)]:
  cy(v+u*(r*d),r*r0,h*r,ma,ax,.003,n)
def setup(target=(-.25,0,0),dist=(-10,-13,7),scale=12):
 world=b.data.worlds.new('World');sc.world=world;world.use_nodes=True
 env=world.node_tree.nodes.new('ShaderNodeTexEnvironment');env.image=b.data.images.load(b.utils.system_resource('DATAFILES',path='studiolights/world/studio.exr') or '/usr/share/blender/datafiles/studiolights/world/studio.exr')
 bg=world.node_tree.nodes.get('Background');world.node_tree.links.new(env.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.53
 b.ops.object.camera_add();o=b.context.object;sc.camera=o;o.data.type='ORTHO';o.data.ortho_scale=scale;o.location=V(target)+V(dist);o.rotation_euler=(-V(dist)).to_track_quat('-Z','Y').to_euler()
 for pt,en,size,col in [((-6,-6,9),870,6,(1,.99,.95)),((4,3,7),1230,5,(.9,.96,1)),((-6,4,3),530,4,(1,.97,.91)),((1,-5,-2),118,5,(.88,.93,1))]:
  b.ops.object.light_add(type='AREA',location=pt);o=b.context.object;o.data.energy=en;o.data.shape='DISK';o.data.size=size;o.data.color=col;o.rotation_euler=(-V(pt)).to_track_quat('-Z','Y').to_euler()
def render(file,w,h,n=10):
 sc.cycles.samples=n;sc.render.resolution_x=w;sc.render.resolution_y=h;sc.render.filepath=os.path.join(os.path.dirname(os.path.realpath(__file__)),'output',file+'.png');b.ops.render.render(write_still=True)
