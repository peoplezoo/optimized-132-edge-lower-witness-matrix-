all:
	$(MAKE) -C "/workspace/research/kissat/build"
kissat:
	$(MAKE) -C "/workspace/research/kissat/build" kissat
tissat:
	$(MAKE) -C "/workspace/research/kissat/build" tissat
clean:
	rm -f "/workspace/research/kissat"/makefile
	rm -f "/workspace/research/kissat"/src/makefile
	-$(MAKE) -C "/workspace/research/kissat/build" clean
	rm -rf "/workspace/research/kissat/build"
coverage:
	$(MAKE) -C "/workspace/research/kissat/build" coverage
format:
	$(MAKE) -C "/workspace/research/kissat/build" format
test:
	$(MAKE) -C "/workspace/research/kissat/build" test
.PHONY: all clean coverage format kissat test tissat
