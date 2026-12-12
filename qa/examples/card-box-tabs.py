"""Generate the two synthetic card-box STL references; Python standard library only."""
import itertools
import struct
from pathlib import Path


def generate(length=70, height=25):
    coords = [
        [0, 2, 4, length - 4, length - 2, length],
        [0, 2, 18, 27, 43, 45],
        [0, 2, height - 3, height - 1, height],
    ]
    cells = set()
    for i, j, k in itertools.product(range(5), range(5), range(4)):
        if k == 0 or i in (0, 4) or j in (0, 4) or (i in (1, 3) and j == 2 and k == 2):
            cells.add((i, j, k))
    faces = []
    for cell in sorted(cells):
        for axis in range(3):
            for side in (-1, 1):
                neighbor = list(cell)
                neighbor[axis] += side
                if tuple(neighbor) in cells:
                    continue
                u, v = (axis + 1) % 3, (axis + 2) % 3
                points = []
                for a, b in ((0, 0), (1, 0), (1, 1), (0, 1)):
                    q = list(cell)
                    q[axis] += side == 1
                    q[u] += a
                    q[v] += b
                    points.append(tuple(coords[d][q[d]] for d in range(3)))
                if side == -1:
                    points.reverse()
                normal = [0, 0, 0]
                normal[axis] = side
                for ids in ((0, 1, 2), (0, 2, 3)):
                    faces.append((normal, [points[n] for n in ids]))
    return bytes(80) + struct.pack("<I", len(faces)) + b"".join(
        struct.pack("<12fH", *normal, *itertools.chain.from_iterable(face), 0)
        for normal, face in faces
    )


if __name__ == "__main__":
    directory = Path(__file__).resolve().parent
    for name, size in (("original", (70, 25)), ("expected", (82, 35))):
        (directory / f"card-box-tabs-{name}.stl").write_bytes(generate(*size))
