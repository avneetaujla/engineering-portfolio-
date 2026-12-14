"""Photo reconstruction of Avneet's two PLA prototypes (portfolio p.3).
Relative proportions only. The photos do not supply manufacturing dimensions
or a view of the hidden side. Do not use this as a fabrication model.
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from scenes import *

def pla(color):
    material = mat(color, 0, .51)
    nodes = material.node_tree.nodes
    wire = material.node_tree.links.new
    coords = nodes.new('ShaderNodeTexCoord')
    bands = nodes.new('ShaderNodeTexWave')
    bands.bands_direction = 'Z'
    bands.inputs['Scale'].default_value = 17.2
    wire(coords.outputs['Object'], bands.inputs['Vector'])
    bump = nodes.new('ShaderNodeBump')
    wire(bands.outputs['Fac'], bump.inputs['Height'])
    bump.inputs['Strength'].default_value = .32
    bump.inputs['Distance'].default_value = .0032
    wire(bump.outputs['Normal'], nodes.get('Principled BSDF').inputs['Normal'])
    return material

def boolean(obj, tool, operation='DIFFERENCE'):
    mod = obj.modifiers.new('Cut', 'BOOLEAN')
    mod.operation, mod.object = operation, tool
    b.context.view_layer.objects.active = obj
    b.ops.object.modifier_apply(modifier=mod.name)
    b.data.objects.remove(tool, do_unlink=True)

def prototype(loc, color, bore, slot_width):
    # Block, extended mounting flange, open transverse slot and locating bore.
    # Differences in the two fits are exaggerated slightly for visibility.
    block = box((-.1, 0, 1.5), (2, 1.68, 3), pla(color), 0)
    flange = box((.99, 0, 1.5), (.29, 3.02, 3), None, 0)
    boolean(block, flange, 'UNION')
    boolean(block, box((.024, 0, 2.77), (slot_width, 2, 1.09), None, 0))
    boolean(block, cy((.024, 0, 1.52), bore, 3.6, None, 'z', 0, 128))
    for side in [-1, 1]:
        for z in [.48, 2.52]:
            boolean(block, cy((1, side*1.17, z), .135, .69, None, 'x', 0, 64))
    bevel = block.modifiers.new('Edge break', 'BEVEL')
    bevel.width, bevel.segments, bevel.harden_normals = .013, 4, True
    block.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    block.location += V(loc)

prototype((-1.78,.51,0), '880403', .401, .974)
prototype((1.65,-.59,0), '014714', .436, 1.06)
studio('b1b7bd')
setup((.1,.05,1.51),(-8,-16,11.6),8.70)
sc.view_settings.exposure = -.4
render('fixture', 1740, 1130, 112)
