"""Conceptual sliding extension for the Cargill gate project."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.realpath(__file__)))
from scenes import *
def gate():
 for x in [-4.4,2]:
  box((x,0,1.83),(.23,.23,3.63),metal)
 for x in [-4.25,-2,0,1.85]:box((x,0,1.83),(.121,.13,3.5),alu)
 for i in range(6):cy((-1.2,0,.33+.616*i),.088,6.39,alu)
 for x in [.74,3.81]:box((x,-.38,1.89),(.16,.15,3.14),orange)
 for z in [.39,1.16,1.92,2.69,3.44]:
  box((2.31,-.38,z),(3.22,.135,.128),orange)
 for z in [.39,3.44]:
  for x in [1,1.81]:
   box((x,-.31,z),(.288,.57,.351),dark)
   for q in [-1,1]:cy((x,-.38,z+.14*q),.073,.22,alu,'y')
   bolt((x,-.61,z),.084,'y')
 studio('bdc7ce');setup((-.36,-.2,1.91),(8,-18,7),10.46)

if __name__ == '__main__':
 gate()
 render('gate',1100,716,16)
