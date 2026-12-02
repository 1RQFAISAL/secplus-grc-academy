#!/bin/bash
cd "$(dirname "$0")" || exit 1
mkdir -p books
perl -e '
  opendir(my $dh, "books") or die $!;
  my @pdfs = sort grep { /\.pdf$/i && -f "books/$_" } readdir($dh);
  closedir($dh);
  open(my $out, ">", "local_books_manifest.js") or die $!;
  print $out "window.LOCAL_BOOKS = [\n";
  for my $i (0..$#pdfs) {
    my $f = $pdfs[$i];
    my $sz = sprintf("%.1f MB", (-s "books/$f") / 1048576);
    my $esc = $f; $esc =~ s/\\/\\\\/g; $esc =~ s/"/\\"/g;
    my $comma = ($i < $#pdfs) ? "," : "";
    print $out "  { name: \"$esc\", path: \"books/$esc\", size: \"$sz\" }$comma\n";
  }
  print $out "];\n";
  close($out);
  print "📚 تم فهرسة " . scalar(@pdfs) . " كتاب PDF داخل مجلد books/\n";
'
