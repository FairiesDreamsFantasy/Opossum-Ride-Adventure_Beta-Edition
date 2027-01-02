# SPDX-License-Identifier: GPL-3.0-or-later
# Opossum Ride Adventure — Official FreeDOS Native Build Makefile
# Supports:
#   - 32-bit DPMI (DJGPP): ORA.EXE & Opossum_Ride_Adventure.exe (with DOSLFN + CWSDPMI)
#   - 16-bit Real Mode (ia16-elf-gcc / Open Watcom): ORA16.EXE (1.44 MB Floppy Target)
#   - Host POSIX Self-Test (gcc): ora-selftest (CI verification binary)

CC_HOST ?= gcc
CC_DJGPP ?= i586-pc-msdosdjgpp-gcc
CC_IA16 ?= ia16-elf-gcc

CFLAGS_COMMON := -O2 -Wall -Wextra -Isrc

.PHONY: all host-test djgpp ia16 clean

all: host-test

host-test: src/ora_main.c src/ora_data.h
	mkdir -p build
	$(CC_HOST) $(CFLAGS_COMMON) src/ora_main.c -o build/ora-selftest
	./build/ora-selftest --self-test

djgpp: src/ora_main.c src/ora_data.h
	mkdir -p build/freedos
	$(CC_DJGPP) $(CFLAGS_COMMON) src/ora_main.c -o build/freedos/ORA.EXE
	cp build/freedos/ORA.EXE build/freedos/Opossum_Ride_Adventure.exe

ia16: src/ora_main.c src/ora_data.h
	mkdir -p build/floppy
	$(CC_IA16) -Os -mcmodel=small -Isrc src/ora_main.c -o build/floppy/ORA16.EXE

clean:
	rm -rf build
